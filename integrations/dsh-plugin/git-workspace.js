import os from "node:os";
import path from "node:path";
// Release Center native Git workspace engine (inspired by local dsh-ide-git v0.45.3 design).
// Zero external npm deps; runs `git` via spawn argv arrays (never shell strings).
// - Read calls run concurrently; mutating calls on the same repo are serialized.
// - Destructive operations require explicit confirm: true.
// - Git hooks are NEVER bypassed (no --no-verify).

import { spawn } from "node:child_process";
import fs from "node:fs";

const FIELD_SEP = "\x1f";
const RECORD_SEP = "\x1e";
const LOG_FORMAT = ["%H", "%h", "%P", "%an", "%ae", "%aI", "%s", "%D"].join(FIELD_SEP) + RECORD_SEP;
const MAX_DIFF_CHARS = 500000;
const MAX_OUTPUT_BYTES = 12 * 1024 * 1024;
const NET_TIMEOUT_MS = 180000;

class GitError extends Error {
  constructor(message, code = "git-failed", status = 400) {
    super(message); this.code = code; this.status = status;
  }
}

function errMsg(e) { return e instanceof Error ? e.message : String(e); }

function badRequest(msg) { throw new GitError(msg, "bad-request", 400); }

function requireRef(v, label) {
  if (typeof v !== "string" || v.trim() === "") badRequest(label + " 不能为空");
  const s = v.trim();
  if (s.startsWith("-")) badRequest(label + " 不能以 - 开头（防止参数注入）");
  if (/[\x00-\x20]/.test(s) || s.length > 250) badRequest(label + " 包含非法字符或过长");
  return s;
}

function optionalPaths(payload) {
  const raw = payload.paths;
  if (raw === undefined || raw === null) return [];
  if (!Array.isArray(raw)) badRequest("paths 必须是数组");
  return raw.map(p => requireRelativePath(p)).filter(p => p && p !== ".");
}

function requireRelativePath(v) {
  if (typeof v !== "string" || v.trim() === "") badRequest("文件路径不能为空");
  const s = v.trim().replace(/\\/g, "/");
  if (path.isAbsolute(s) || /^[A-Za-z]:/.test(s) || s.split("/").includes("..")) {
    badRequest("文件路径必须位于仓库内部: " + s);
  }
  return s;
}

function clampInt(v, min, max, def) {
  const n = Number(v);
  return Number.isFinite(n) ? Math.min(max, Math.max(min, Math.floor(n))) : def;
}

function gitEnv() {
  const env = { ...process.env, GIT_TERMINAL_PROMPT: "0", GIT_OPTIONAL_LOCKS: "0" };
  if (process.env.GIT_CONFIG_COUNT === undefined) {
    env.GIT_CONFIG_COUNT = "1";
    env.GIT_CONFIG_KEY_0 = "core.quotePath";
    env.GIT_CONFIG_VALUE_0 = "false";
  }
  return env;
}

function runGit(cwd, args, options = {}) {
  const timeoutMs = options.timeoutMs || 60000;
  return new Promise((resolve, reject) => {
    let child;
    try {
      child = spawn(options.gitBin || "git", args, { cwd, windowsHide: true, env: gitEnv() });
    } catch (e) { reject(new GitError("无法启动 git: " + errMsg(e), "git-missing", 500)); return; }
    const out = [];
    const err = [];
    let outBytes = 0;
    let settled = false;
    const timer = setTimeout(() => {
      if (settled) return; settled = true;
      try { child.kill("SIGKILL"); } catch {}
      reject(new GitError("git " + (args[0] || "") + " 超时（" + timeoutMs + "ms）", "git-timeout", 504));
    }, timeoutMs);
    child.stdout.on("data", chunk => { outBytes += chunk.length; if (outBytes <= MAX_OUTPUT_BYTES) out.push(chunk); });
    child.stderr.on("data", chunk => { if (Buffer.concat(err).length < MAX_OUTPUT_BYTES) err.push(chunk); });
    child.on("error", e => { if (settled) return; settled = true; clearTimeout(timer); reject(new GitError("无法运行 git: " + errMsg(e), "git-missing", 500)); });
    child.on("close", (code, signal) => {
      if (settled) return; settled = true; clearTimeout(timer);
      const outBuf = Buffer.concat(out);
      resolve({ code: code === null ? -1 : code, signal, stdout: outBuf.toString("utf8"), stdoutBytes: outBuf, stderr: Buffer.concat(err).toString("utf8") });
    });
  });
}

async function gitOk(cwd, args, options = {}) {
  const r = await runGit(cwd, args, options);
  if (r.code !== 0) {
    const detail = (r.stderr || "").trim() || (r.stdout || "").trim() || ("exit " + r.code);
    throw new GitError("git " + (args[0] || "") + " 失败: " + detail.slice(0, 1200), "git-failed", 409);
  }
  return options.withStderr ? ((r.stderr || "") + (r.stdout || "")) : r.stdout;
}

function trackingOf(text) {
  const a = /\bahead (\d+)/.exec(text || "");
  const b = /\bbehind (\d+)/.exec(text || "");
  return { ahead: a ? parseInt(a[1], 10) : 0, behind: b ? parseInt(b[1], 10) : 0 };
}

function parseLog(stdout) {
  const commits = [];
  for (const rec of String(stdout || "").split(RECORD_SEP)) {
    const t = rec.replace(/^\n+/, "");
    if (!t.trim()) continue;
    const p = t.split(FIELD_SEP);
    if (p.length < 8) continue;
    commits.push({
      hash: p[0], shortHash: p[1],
      parents: p[2].trim() ? p[2].trim().split(" ") : [],
      author: p[3], email: p[4], date: p[5], subject: p[6],
      refs: p[7].trim() ? p[7].split(",").map(s => s.trim()).filter(Boolean) : [],
    });
  }
  return commits;
}

function parsePorcelain(stdout) {
  const records = stdout.split("\u0000");
  const entries = [];
  for (let i = 0; i < records.length; i++) {
    const r = records[i];
    if (r.length < 4) continue;
    const x = r[0], y = r[1];
    let filePath = r.slice(3);
    let origPath;
    if (x === "R" || x === "C" || y === "R" || y === "C") {
      const next = records[i + 1];
      if (next !== undefined && next !== "") { origPath = next; i += 1; }
    }
    entries.push({ x, y, path: filePath, origPath });
  }
  return entries;
}

function classify(entries) {
  const staged = [], unstaged = [], untracked = [], conflicted = [];
  for (const e of entries) {
    const pair = e.x + e.y;
    if (pair === "??") { if (path.basename(e.path) !== ".DS_Store") untracked.push(e); continue; }
    if (pair === "!!") continue;
    if (["DD", "AU", "UD", "UA", "DU", "AA", "UU"].includes(pair)) { conflicted.push(e); continue; }
    if (e.x !== " " && e.x !== "?") staged.push(e);
    if (e.y !== " " && e.y !== "?") unstaged.push(e);
  }
  return { staged, unstaged, untracked, conflicted };
}

async function numstatOf(root, extraArgs) {
  const r = await runGit(root, ["diff", "--numstat", "-z", ...extraArgs]);
  const map = new Map();
  if (r.code !== 0) return map;
  const recs = r.stdout.split("\u0000");
  for (let i = 0; i < recs.length; i++) {
    const s = recs[i]; if (!s) continue;
    const t1 = s.indexOf("\t"), t2 = s.indexOf("\t", t1 + 1);
    if (t1 < 0 || t2 < 0) continue;
    const aRaw = s.slice(0, t1), dRaw = s.slice(t1 + 1, t2);
    let fp = s.slice(t2 + 1);
    if (fp === "") { fp = recs[i + 1] || ""; if (recs[i + 2]) i += 2; else i += 1; }
    const binary = aRaw === "-" || dRaw === "-";
    map.set(fp, { additions: binary ? 0 : parseInt(aRaw, 10) || 0, deletions: binary ? 0 : parseInt(dRaw, 10) || 0, binary });
  }
  return map;
}

function decorate(entries, statMap) {
  return entries.map(e => {
    const s = statMap.get(e.path);
    return { path: e.path, origPath: e.origPath, index: e.x, worktree: e.y, additions: s ? s.additions : 0, deletions: s ? s.deletions : 0, binary: s ? !!s.binary : false };
  });
}

function operationState(gitDir) {
  const exists = n => { try { return fs.existsSync(path.join(gitDir, n)); } catch { return false; } };
  if (exists("rebase-merge") || exists("rebase-apply")) return "rebase";
  if (exists("MERGE_HEAD")) return "merge";
  if (exists("CHERRY_PICK_HEAD")) return "cherry-pick";
  return "";
}

export function createGitWorkspace(getSettings) {
  const writeQueues = new Map();

  function withWriteLock(root, fn) {
    const prev = writeQueues.get(root) || Promise.resolve();
    const next = prev.catch(() => {}).then(fn);
    writeQueues.set(root, next);
    return next.finally(() => { if (writeQueues.get(root) === next) writeQueues.delete(root); });
  }

  async function resolveRoot(payload = {}) {
    const settings = (getSettings && getSettings()) || {};
    let candidate = typeof payload.repo_path === "string" && payload.repo_path.trim() ? payload.repo_path.trim() : "";
    if (!candidate && typeof payload.repo_id === "string" && (payload.repo_id === "backend" || payload.repo_id === "frontend")) {
      const ws = (typeof payload.workspace_dir === "string" && payload.workspace_dir.trim()) ? payload.workspace_dir.trim() : (settings.workspaceDir || "");
      if (!ws) badRequest("未配置默认工作区目录 workspaceDir，请传 repo_path 指定具体仓库目录");
      const sub = payload.repo_id === "backend" ? (settings.backendDirName || "data-platform-server") : (settings.frontendDirName || "data-platform-ui-admin");
      candidate = path.join(ws, sub);
    }
    if (!candidate && settings.workspaceDir) candidate = settings.workspaceDir;
    if (!candidate) badRequest("请提供 repo_path（本地 Git 仓库目录）或先配置默认工作区目录");
    const abs = path.resolve(candidate);
    const r = await runGit(abs, ["rev-parse", "--show-toplevel"]);
    if (r.code !== 0) throw new GitError("目录不是 Git 仓库: " + abs, "not-git-repo", 400);
    return path.resolve(r.stdout.trim());
  }

  async function gitDirOf(root) {
    const out = (await gitOk(root, ["rev-parse", "--git-dir"])).trim();
    return path.isAbsolute(out) ? out : path.resolve(root, out);
  }

  async function currentBranchOf(root) {
    return (await gitOk(root, ["rev-parse", "--abbrev-ref", "HEAD"])).trim();
  }

  // Branch guard policy comes from branch-policy.json (settings.guard) so teams can
  // configure their own baseline/integration branches; defaults are generic.
  function guardPolicy() {
    const settings = (getSettings && getSettings()) || {};
    const g = settings.guard || {};
    return {
      productionBranch: (typeof g.productionBranch === "string" && g.productionBranch) ? g.productionBranch : "main",
      integrationBranches: Array.isArray(g.integrationBranches) ? g.integrationBranches.filter((x) => typeof x === "string" && x) : [],
      archivePrefixes: (Array.isArray(g.archivePrefixes) && g.archivePrefixes.length) ? g.archivePrefixes : ["archive/"],
    };
  }

  function isBaselineBranch(branch) {
    const pol = guardPolicy();
    return branch === pol.productionBranch || branch === "main" || branch === "master";
  }

  function branchGuardNote(branch) {
    const pol = guardPolicy();
    if (branch === pol.productionBranch) return "生产基线分支（" + branch + "）：合并方向只允许基线分支按规范方向合入其它分支。";
    if (pol.integrationBranches.includes(branch)) return "集成分支（" + branch + "）：按团队分支规范禁止直接开发提交，只允许基线分支 → 本分支单向合入。";
    if (branch && pol.archivePrefixes.some((pre) => branch.startsWith(pre))) return "归档分支：仅允许查看。";
    return "";
  }

  function checkMergeDirection(currentBranch, sourceBranch, payload) {
    // Warn on configured forbidden merge directions unless user explicitly overrides in UI.
    if (payload.allow_direction_override === true) return;
    const pol = guardPolicy();
    const src = (sourceBranch || "").replace(/^origin\//, "");
    const dst = currentBranch || "";
    if (pol.integrationBranches.includes(src) && !pol.integrationBranches.includes(dst)) {
      throw new GitError("团队分支规范禁止将集成分支 " + src + " 反向合入其他分支（" + dst + "）。如确为人工特殊安排，请勾选「我已确认分支方向」后重试。", "branch-direction-guard", 409);
    }
  }

  async function summary(payload = {}) {
    const root = await resolveRoot(payload);
    const gd = await gitDirOf(root);
    const [branchInfo, statusOut, unstagedStat, stagedStat, stashOut, head] = await Promise.all([
      (async () => {
        const br = await currentBranchOf(root);
        const detached = br === "HEAD";
        let upstream = null, ahead = 0, behind = 0;
        if (!detached) {
          const u = await runGit(root, ["rev-parse", "--abbrev-ref", "--symbolic-full-name", br + "@{u}"]);
          if (u.code === 0 && u.stdout.trim()) {
            upstream = u.stdout.trim();
            const cnt = await runGit(root, ["rev-list", "--left-right", "--count", upstream + "..." + br]);
            if (cnt.code === 0) { const p = cnt.stdout.trim().split(/\s+/); behind = parseInt(p[0], 10) || 0; ahead = parseInt(p[1], 10) || 0; }
          }
        }
        return { branch: br, detached, upstream, ahead, behind };
      })(),
      gitOk(root, ["status", "--porcelain=v1", "-z", "--untracked-files=all"]),
      numstatOf(root, []),
      numstatOf(root, ["--cached"]),
      runGit(root, ["rev-list", "--walk-reflogs", "--count", "refs/stash"]),
      gitOk(root, ["rev-parse", "HEAD"]).catch(() => ""),
    ]);
    const groups = classify(parsePorcelain(statusOut));
    const stashCount = stashOut.code === 0 ? parseInt(stashOut.stdout.trim(), 10) || 0 : 0;
    const remoteUrl = await gitOk(root, ["config", "--get", "remote.origin.url"]).catch(() => "");
    return {
      repoRoot: root, ...branchInfo, head: head.trim(),
      originUrl: remoteUrl.trim(), stashCount, operation: operationState(gd),
      policyNote: branchGuardNote(branchInfo.branch),
      changes: {
        staged: decorate(groups.staged, stagedStat),
        unstaged: decorate(groups.unstaged, unstagedStat),
        untracked: decorate(groups.untracked, new Map()),
        conflicted: decorate(groups.conflicted, new Map()),
      },
    };
  }

  async function branches(payload = {}) {
    const root = await resolveRoot(payload);
    const branch = await currentBranchOf(root);
    const format = ["%(refname)", "%(refname:short)", "%(objectname)", "%(objectname:short)", "%(HEAD)", "%(upstream:short)", "%(committerdate:iso-strict)", "%(contents:subject)", "%(symref)", "%(upstream:track)"].join(FIELD_SEP) + RECORD_SEP;
    const out = await gitOk(root, ["for-each-ref", "--format=" + format, "refs/heads", "refs/remotes", "refs/tags"]);
    const local = [], remote = [], tags = [];
    for (const rec of out.split(RECORD_SEP)) {
      const t = rec.replace(/^\n+/, "");
      if (!t.trim()) continue;
      const p = t.split(FIELD_SEP);
      if (p.length < 9) continue;
      const entry = {
        name: p[1], hash: p[2], shortHash: p[3], head: p[4] === "*",
        upstream: p[5] || null, date: p[6], subject: p[7], ...trackingOf(p[9]),
      };
      if (p[0].startsWith("refs/heads/")) local.push(entry);
      else if (p[0].startsWith("refs/remotes/") && !/^refs\/remotes\/[^/]+\/HEAD$/.test(p[0])) remote.push(entry);
      else if (p[0].startsWith("refs/tags/")) tags.push({ name: entry.name, hash: entry.hash, shortHash: entry.shortHash, date: entry.date, subject: entry.subject });
    }
    const remoteByName = new Map();
    for (const r of remote) {
      const slash = r.name.indexOf("/");
      if (slash !== -1) {
        const remoteShort = r.name.slice(slash + 1);
        const key = r.name.slice(0, slash);
        if (key === "origin" || !remoteByName.has(remoteShort)) remoteByName.set(remoteShort, r.name);
      }
    }
    await Promise.all(local.map(async b => {
      const cmp = b.upstream || remoteByName.get(b.name) || ("origin/" + b.name);
      b.compareRef = cmp;
      try {
        const lr = await gitOk(root, ["rev-list", "--left-right", "--count", "refs/heads/" + b.name + "..." + cmp]);
        const [a, be] = lr.trim().split(/\s+/).map(n => parseInt(n, 10) || 0);
        b.ahead = a; b.behind = be;
      } catch (_) { /* remote counterpart may not exist */ }
    }));
    local.sort((a, b) => (a.head === b.head ? a.name.localeCompare(b.name) : a.head ? -1 : 1));
    remote.sort((a, b) => a.name.localeCompare(b.name));
    tags.sort((a, b) => a.name.localeCompare(b.name));
    const remotesOut = await runGit(root, ["remote"]);
    return { repoRoot: root, branch, local, remote, tags, remotes: remotesOut.code === 0 ? remotesOut.stdout.split("\n").map(s => s.trim()).filter(Boolean) : [] };
  }

  async function log(payload = {}) {
    const root = await resolveRoot(payload);
    const limit = clampInt(payload.limit, 1, 300, 100);
    const skip = clampInt(payload.skip, 0, 1000000, 0);
    const text = typeof payload.text === "string" ? payload.text.trim().toLowerCase() : "";
    const author = typeof payload.author === "string" ? payload.author.trim() : "";
    const args = ["log", "--date-order", "--pretty=format:" + LOG_FORMAT];
    // When text filter is present, fetch a larger candidate window and filter across subject/hash/refs author-side.
    const rawLimit = text ? Math.min(600, Math.max(limit * 4, 200)) : limit + 1;
    args.push("--max-count=" + rawLimit);
    if (skip > 0) args.push("--skip=" + skip);
    if (payload.all_branches === true || payload.allBranches === true) args.push("--branches", "--remotes");
    else if (typeof payload.rev === "string" && payload.rev.trim()) args.push(requireRef(payload.rev, "rev"));
    if (author) args.push("--author=" + author);
    if (typeof payload.since === "string" && payload.since.trim()) args.push("--since=" + payload.since.trim());
    if (typeof payload.until === "string" && payload.until.trim()) args.push("--until=" + payload.until.trim());
    if (typeof payload.path === "string" && payload.path.trim()) args.push("--", requireRelativePath(payload.path));
    const out = await gitOk(root, args);
    let all = parseLog(out);
    if (text) {
      all = all.filter(c => (c.subject || "").toLowerCase().includes(text) || (c.hash || "").toLowerCase().startsWith(text) || (c.shortHash || "").toLowerCase().startsWith(text) || c.refs.some(r => r.toLowerCase().includes(text)));
    }
    const hasMore = !text && all.length > limit;
    return { repoRoot: root, commits: hasMore ? all.slice(0, limit) : all.slice(0, text ? limit : all.length), hasMore, skip, limit };
  }

  async function commitDetail(payload = {}) {
    const root = await resolveRoot(payload);
    const hash = requireRef(payload.hash, "hash");
    const metaFormat = ["%H", "%h", "%P", "%an", "%ae", "%aI", "%s", "%b", "%D"].join(FIELD_SEP);
    const meta = (await gitOk(root, ["show", "-s", "--format=" + metaFormat, hash])).replace(/\n$/, "").split(FIELD_SEP);
    const numstatOut = await gitOk(root, ["show", "--numstat", "-z", "--format=", "-m", "--first-parent", hash]);
    const records = numstatOut.split("\u0000");
    const files = [];
    for (let i = 0; i < records.length; i++) {
      const s = records[i]; if (!s) continue;
      const t1 = s.indexOf("\t"), t2 = s.indexOf("\t", t1 + 1);
      if (t1 < 0 || t2 < 0) continue;
      let fp = s.slice(t2 + 1), origPath;
      if (fp === "") { origPath = records[i + 1]; fp = records[i + 2] || ""; i += 2; }
      const aRaw = s.slice(0, t1), dRaw = s.slice(t1 + 1, t2);
      const binary = aRaw === "-" || dRaw === "-";
      files.push({ path: fp, origPath: origPath || undefined, additions: binary ? 0 : parseInt(aRaw, 10) || 0, deletions: binary ? 0 : parseInt(dRaw, 10) || 0, binary });
    }
    return { hash: meta[0], shortHash: meta[1], parents: meta[2] && meta[2].trim() ? meta[2].trim().split(" ") : [], author: meta[3], email: meta[4], date: meta[5], subject: meta[6], body: meta[7] || "", refs: meta[8] ? meta[8].split(",").map(s => s.trim()).filter(Boolean) : [], files };
  }

  async function diff(payload = {}) {
    const root = await resolveRoot(payload);
    const hasHash = typeof payload.hash === "string" && payload.hash.trim();
    if (payload.untracked === true) {
      const rel = requireRelativePath(payload.path);
      const headerPath = rel.split(path.sep).join("/");
      const r = await runGit(root, ["diff", "--no-color", "--no-ext-diff", "-U3", "--no-index", "--", "/dev/null", headerPath]);
      if (r.code !== 0 && r.code !== 1) throw new GitError("无法生成未跟踪文件 diff: " + (r.stderr || r.stdout), "git-failed", 409);
      const truncated = r.stdout.length > MAX_DIFF_CHARS;
      return { patch: truncated ? r.stdout.slice(0, MAX_DIFF_CHARS) : r.stdout, truncated };
    }
    let args;
    if (hasHash) args = ["show", "-m", "--first-parent", "--no-color", "--no-ext-diff", "-U3", "--format=", requireRef(payload.hash, "hash")];
    else { args = ["diff", "--no-color", "--no-ext-diff", "-U3"]; if (payload.staged === true) args.push("--cached"); }
    if (typeof payload.path === "string" && payload.path.trim()) args.push("--", requireRelativePath(payload.path));
    const out = await gitOk(root, args);
    const truncated = out.length > MAX_DIFF_CHARS;
    return { patch: truncated ? out.slice(0, MAX_DIFF_CHARS) : out, truncated };
  }

  async function runAction(action, payload = {}) {
    const root = await resolveRoot(payload);
    const readOps = new Set(["summary", "branches", "log", "commitDetail", "diff"]);
    const exec = async (act = action, pl = payload) => {
      switch (act) {
        case "summary": return summary(pl);
        case "branches": return branches(pl);
        case "log": return log(pl);
        case "commitDetail": return commitDetail(pl);
        case "diff": return diff(pl);

        case "stage": {
          const paths = optionalPaths(pl);
          await gitOk(root, ["add", "-A", "--", ...paths]);
          return { staged: paths.length };
        }
        case "unstage": {
          const paths = optionalPaths(pl);
          const r = await runGit(root, ["reset", "-q", "HEAD", "--", ...paths]);
          if (r.code !== 0) await gitOk(root, ["rm", "--cached", "-r", "-q", "--", ...paths]);
          return { unstaged: paths.length };
        }
        case "discard": {
          const paths = optionalPaths(pl).filter(p => p !== "." && p !== "./");
          if (!paths.length) badRequest("请选择要还原的文件");
          if (pl.confirm !== true) badRequest("丢弃文件改动需要 confirm: true 确认");
          if (pl.untracked === true) await gitOk(root, ["clean", "-f", "-d", "--", ...paths]);
          else await gitOk(root, ["checkout", "HEAD", "--", ...paths]);
          return { discarded: paths.length };
        }
        case "commit": {
          const msg = typeof pl.message === "string" ? pl.message.trim() : "";
          if (!msg) badRequest("提交说明不能为空");
          const cur = await currentBranchOf(root);
          if (guardPolicy().integrationBranches.includes(cur) && pl.allow_branch_rule !== true) {
            throw new GitError("当前分支为集成分支 " + cur + "，按团队分支规范禁止直接开发提交。若确认为用户明确安排的临时提交，请勾选确认后重试。", "branch-rule", 409);
          }
          const paths = optionalPaths(pl);
          if (paths.length) await gitOk(root, ["add", "-A", "--", ...paths]);
          const args = ["commit", "-m", msg];
          if (pl.amend === true) args.push("--amend");
          if (pl.signoff === true) args.push("--signoff");
          const out = await gitOk(root, args);
          const result = { output: out.trim(), branch: cur };
          if (pl.push === true) {
            if (pl.confirm !== true) badRequest("推送需要 confirm: true 确认");
            const pushed = await runGit(root, ["push"], { timeoutMs: NET_TIMEOUT_MS });
            result.pushed = pushed.code === 0;
            if (pushed.code !== 0) result.pushError = (pushed.stderr || pushed.stdout || "push failed").trim();
          }
          return result;
        }
        case "checkout": {
          const target = requireRef(pl.branch, "branch");
          const args = ["checkout"];
          if (pl.create === true) {
            args.push("-b", target);
            if (pl.track === true && pl.startPoint) args.push("--track");
            if (pl.startPoint) args.push(requireRef(pl.startPoint, "startPoint"));
            await gitOk(root, args);
            return { branch: target, created: true };
          }
          args.push(target);
          await gitOk(root, args);
          return { branch: target, created: false };
        }
        case "branchCreate": {
          const name = requireRef(pl.name, "name");
          const args = ["branch", name];
          if (pl.startPoint) args.push(requireRef(pl.startPoint, "startPoint"));
          await gitOk(root, args);
          return { branch: name };
        }
        case "branchDelete": {
          const name = requireRef(pl.name, "name");
          if (pl.confirm !== true) badRequest("删除分支需要 confirm: true 确认");
          const cur = await currentBranchOf(root);
          if (name === cur) badRequest("不能删除当前所在分支");
          await gitOk(root, ["branch", pl.force === true ? "-D" : "-d", name]);
          return { deleted: name };
        }
        case "branchRename": {
          const name = requireRef(pl.name, "name");
          if (pl.oldName) { await gitOk(root, ["branch", "-m", requireRef(pl.oldName, "oldName"), name]); }
          else await gitOk(root, ["branch", "-m", name]);
          return { branch: name };
        }
        case "merge": {
          const source = requireRef(pl.branch, "branch");
          const cur = await currentBranchOf(root);
          checkMergeDirection(cur, source, pl);
          const args = ["merge", "--no-edit"];
          if (pl.ffOnly === true) args.push("--ff-only");
          if (pl.noFf === true) args.push("--no-ff");
          if (pl.squash === true) args.push("--squash");
          if (pl.noCommit === true) args.push("--no-commit");
          args.push(source);
          const r = await runGit(root, args, { timeoutMs: NET_TIMEOUT_MS });
          const combined = (r.stdout + "\n" + r.stderr).trim();
          const conflicted = /CONFLICT|Automatic merge failed/.test(combined);
          if (r.code !== 0 && !conflicted) throw new GitError(combined || "merge failed", "git-failed", 409);
          return { branch: source, conflicted, output: combined };
        }
        case "mergeAbort": {
          const out = await gitOk(root, ["merge", "--abort"]);
          return { output: out.trim() };
        }
        case "rebase": {
          const onto = requireRef(pl.onto, "onto");
          const r = await runGit(root, ["rebase", onto], { timeoutMs: NET_TIMEOUT_MS });
          const combined = (r.stdout + "\n" + r.stderr).trim();
          const conflicted = /CONFLICT|could not apply/.test(combined);
          if (r.code !== 0 && !conflicted) throw new GitError(combined || "rebase failed", "git-failed", 409);
          return { onto, conflicted, output: combined };
        }
        case "rebaseAbort": {
          const out = await gitOk(root, ["rebase", "--abort"]);
          return { output: out.trim() };
        }
        case "cherryPick": {
          const hashes = Array.isArray(pl.hashes) ? pl.hashes.map(h => requireRef(h, "hash")) : [requireRef(pl.hash, "hash")];
          if (pl.confirm !== true) badRequest("Cherry-pick 优选提交需要 confirm: true 确认");
          const cur = await currentBranchOf(root);
          if (guardPolicy().integrationBranches.includes(cur) && pl.allow_branch_rule !== true) {
            // Conservative guard only when picking from test branch explicitly flagged by UI
            if (pl.from_test_branch === true) throw new GitError("团队分支规范禁止从测试集成分支向开发/功能分支直接 cherry-pick 集成提交。请勾选分支规则确认后重试。", "branch-rule", 409);
          }
          const r = await runGit(root, ["cherry-pick", ...hashes], { timeoutMs: NET_TIMEOUT_MS });
          const combined = (r.stdout + "\n" + r.stderr).trim();
          const conflicted = /CONFLICT/.test(combined);
          if (r.code !== 0 && !conflicted) throw new GitError(combined || "cherry-pick failed", "git-failed", 409);
          return { hashes, conflicted, output: combined };
        }
        case "revert": {
          const hash = requireRef(pl.hash, "hash");
          const r = await runGit(root, ["revert", "--no-edit", hash], { timeoutMs: NET_TIMEOUT_MS });
          const combined = (r.stdout + "\n" + r.stderr).trim();
          const conflicted = /CONFLICT/.test(combined);
          if (r.code !== 0 && !conflicted) throw new GitError(combined || "revert failed", "git-failed", 409);
          return { hash, conflicted, output: combined };
        }
        case "reset": {
          const hash = requireRef(pl.hash, "hash");
          const mode = ["soft", "mixed", "hard"].includes(pl.mode) ? pl.mode : "mixed";
          if (mode === "hard" && pl.confirm !== true) badRequest("硬重置 --hard 会丢弃工作区改动，需要 confirm: true 确认");
          await gitOk(root, ["reset", "--" + mode, hash]);
          return { hash, mode };
        }
        case "fetch": {
          const args = ["fetch", "--no-tags"];
          const remoteName = pl.remote ? requireRef(pl.remote, "remote") : "origin";
          if (pl.all === true) { args.push("--all"); }
          else if (pl.branch) {
            args.push(remoteName, requireRef(pl.branch, "refspec"));
          } else {
            args.push(remoteName);
            if (pl.prune !== false) args.push("--prune");
          }
          const out = await gitOk(root, args, { timeoutMs: NET_TIMEOUT_MS, withStderr: true });
          return { output: (out + "\n").trim() };
        }
        case "updateBranch": {
          const remoteName = requireRef(pl.remote || "origin", "remote");
          const targetBranch = requireRef(pl.branch, "branch");
          await gitOk(root, ["fetch", "--prune", remoteName], { timeoutMs: NET_TIMEOUT_MS });
          // Update current branch from target branch safely without switching
          const out = await gitOk(root, ["pull", "--ff-only", remoteName, targetBranch], { timeoutMs: NET_TIMEOUT_MS });
          return { output: (out + "\n").trim(), branch: targetBranch };
        }
        case "syncBranch": {
          // Update/merge ONE specific local branch with its OWN remote counterpart (origin/<branch> or upstream) WITHOUT touching current branch checkout
          const branchName = requireRef(pl.branch, "branch");
          const mode = pl.mode === "ff-only" ? "ff-only" : "merge";
          const cur = await currentBranchOf(root);
          // Determine remote counterpart
          let remoteRef = null, remoteName = "origin", remoteShort = branchName;
          const uRes = await runGit(root, ["rev-parse", "--abbrev-ref", "--symbolic-full-name", branchName + "@{u}"]);
          if (uRes.code === 0 && uRes.stdout.trim()) {
            remoteRef = uRes.stdout.trim();
            remoteName = remoteRef.split("/")[0];
            remoteShort = remoteRef.slice(remoteName.length + 1);
          } else {
            remoteRef = "origin/" + branchName;
          }
          await gitOk(root, ["fetch", "--no-tags", remoteName, "refs/heads/" + remoteShort + ":refs/remotes/" + remoteName + "/" + remoteShort], { timeoutMs: NET_TIMEOUT_MS });
          // If branch is the currently checked-out branch, merge/pull directly in current working tree
          if (branchName === cur) {
            const args = ["merge"];
            if (mode === "ff-only") args.push("--ff-only");
            args.push("--no-edit", remoteRef);
            const r = await runGit(root, args, { timeoutMs: NET_TIMEOUT_MS });
            const combined = (r.stdout + "\n" + r.stderr).trim();
            const conflicted = /CONFLICT|Automatic merge failed/.test(combined);
            if (r.code !== 0 && !conflicted) throw new GitError(combined || "merge failed", "git-failed", 409);
            return { branch: branchName, remoteRef, inCurrent: true, conflicted, upToDate: /Already up[ -]to[ -]date/.test(combined), output: combined };
          }
          // Non-current branch: use an isolated temporary worktree so current checkout & dirty working tree are 100% untouched
          const tmpBase = os.tmpdir();
          const tmpDir = path.join(tmpBase, "rc-sync-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8));
          try {
            await gitOk(root, ["worktree", "add", tmpDir, branchName]);
            const mArgs = ["-C", tmpDir, "merge"];
            if (mode === "ff-only") mArgs.push("--ff-only");
            mArgs.push("--no-edit", remoteRef);
            const r = await runGit(root, mArgs, { timeoutMs: NET_TIMEOUT_MS });
            const combined = (r.stdout + "\n" + r.stderr).trim();
            const conflicted = r.code !== 0 && /CONFLICT|Automatic merge failed/.test(combined);
            if (r.code !== 0) {
              if (conflicted) { await runGit(root, ["-C", tmpDir, "merge", "--abort"]); }
              return { branch: branchName, remoteRef, inCurrent: false, conflicted: true, upToDate: false, output: combined || "merge failed" };
            }
            return { branch: branchName, remoteRef, inCurrent: false, conflicted: false, upToDate: /Already up[ -]to[ -]date/.test(combined), output: combined };
          } finally {
            await runGit(root, ["worktree", "remove", "--force", tmpDir]);
            try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch (_) {}
            await runGit(root, ["worktree", "prune"]);
          }
        }
        case "syncAllBranches": {
          if (pl.confirm !== true) badRequest("批量同步合并全部同名分支需要 confirm: true 确认");
          // Update/merge EVERY local branch with its OWN corresponding remote branch (origin/<branch>) independently
          const cur = await currentBranchOf(root);
          const remotesRes = await runGit(root, ["remote"]);
          const remoteNames = (remotesRes.stdout || "").split(/\r?\n/).map(s => s.trim()).filter(Boolean);
          const primaryRemote = remoteNames.includes("origin") ? "origin" : (remoteNames[0] || "origin");
          // Fetch all remote refs once
          try { await gitOk(root, ["fetch", "--prune", primaryRemote], { timeoutMs: NET_TIMEOUT_MS }); } catch (_) {}
          const listOut = await gitOk(root, ["for-each-ref", "--format=%(refname:short)", "refs/heads"]);
          const branches = listOut.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
          const results = [];
          for (const br of branches) {
            // Resolve upstream remote ref or origin/<branch>
            const uRes = await runGit(root, ["rev-parse", "--abbrev-ref", "--symbolic-full-name", br + "@{u}"]);
            let remoteRef = (uRes.code === 0 && uRes.stdout.trim()) ? uRes.stdout.trim() : (primaryRemote + "/" + br);
            // Check remote ref exists
            const chk = await runGit(root, ["rev-parse", "--verify", "--quiet", remoteRef]);
            if (chk.code !== 0) { results.push({ branch: br, status: "no-remote", detail: "无对应远程分支 " + remoteRef }); continue; }
            const countRes = await runGit(root, ["rev-list", "--count", br + ".." + remoteRef]);
            const behind = parseInt(countRes.stdout.trim(), 10) || 0;
            if (behind === 0) { results.push({ branch: br, status: "up-to-date", detail: "已是最新" }); continue; }
            if (br === cur) {
              const stDirty = await runGit(root, ["status", "--porcelain", "--untracked-files=no"]);
              if (stDirty.code === 0 && stDirty.stdout.trim()) { results.push({ branch: br, status: "dirty-skipped", detail: "当前分支有未提交改动（" + behind + " 个远程新提交未合并），已跳过保护现场" }); continue; }
            }
            try {
              const r = await exec("syncBranch", { ...pl, branch: br, mode: "merge" });
              if (r.conflicted) results.push({ branch: br, status: "conflicted", detail: behind + " 个新提交，合并冲突已自动中止并跳过", remoteRef });
              else results.push({ branch: br, status: r.upToDate ? "up-to-date" : "merged", detail: (r.upToDate ? "已是最新" : "已合并 " + behind + " 个提交"), remoteRef });
            } catch (e) {
              results.push({ branch: br, status: "failed", detail: String(e.message || e).slice(0, 200) });
            }
          }
          const summary = { total: branches.length, merged: results.filter(r => r.status === "merged").length, upToDate: results.filter(r => r.status === "up-to-date").length, conflicted: results.filter(r => r.status === "conflicted").length, skipped: results.filter(r => r.status === "dirty-skipped" || r.status === "no-remote").length, failed: results.filter(r => r.status === "failed").length, currentBranch: cur, results };
          return summary;
        }
        case "pull": {
          const mode = ["ff-only", "rebase", "merge"].includes(pl.mode) ? pl.mode : "ff-only";
          const args = ["pull"];
          if (mode === "ff-only") args.push("--ff-only");
          else if (mode === "rebase") args.push("--rebase");
          else args.push("--no-rebase");
          if (pl.remote) args.push(requireRef(pl.remote, "remote"));
          if (pl.branch) args.push(requireRef(pl.branch, "branch"));
          const out = await gitOk(root, args, { timeoutMs: NET_TIMEOUT_MS, withStderr: true });
          return { mode, output: out.trim() };
        }
        case "deleteRemoteBranch": {
          if (pl.confirm !== true) badRequest("删除远程分支需要 confirm: true 确认");
          const targetBranch = requireRef(pl.branch || pl.ref, "branch");
          if (isBaselineBranch(targetBranch)) badRequest("禁止删除远程基线分支 " + targetBranch);
          const remoteName = requireRef(pl.remote || "origin", "remote");
          const out = await gitOk(root, ["push", remoteName, "--delete", targetBranch], { timeoutMs: NET_TIMEOUT_MS });
          return { output: (out + "\n").trim(), deletedRemote: targetBranch };
        }
        case "push": {
          if (pl.confirm !== true) badRequest("Git push 操作需要 confirm: true 确认");
          const args = ["push"];
          if (pl.tags === true) args.push("--tags");
          if (pl.setUpstream === true) args.push("--set-upstream");
          if (pl.force === true) {
            const target = pl.branch ? requireRef(pl.branch, "branch") : await currentBranchOf(root);
            if (isBaselineBranch(target)) badRequest("禁止对基线分支 " + target + " 强推 (--force)");
            args.push("--force-with-lease");
          }
          const remoteArg = pl.remote ? requireRef(pl.remote, "remote") : "origin";
          if (remoteArg) args.push(remoteArg);
          if (pl.branch) {
            const branchArg = requireRef(pl.branch, "branch");
            if (pl.dstBranch) args.push(branchArg + ":" + requireRef(pl.dstBranch, "dstBranch"));
            else args.push(branchArg);
          }
          const out = await gitOk(root, args, { timeoutMs: NET_TIMEOUT_MS, withStderr: true });
          return { output: (out + "\n").trim() };
        }
        case "branchIncoming": {
          const target = requireRef(pl.branch || pl.rev, "branch");
          const baseRef = pl.base ? requireRef(pl.base, "base") : "HEAD";
          const fmt = "%H%x1f%h%x1f%an%x1f%aI%x1f%s";
          const raw = await gitOk(root, ["log", "--max-count=80", "--pretty=format:" + fmt, baseRef + ".." + target]);
          const commits = raw.split(/\r?\n/).filter(Boolean).map(line => {
            const [hash, shortHash, author, date, ...rest] = line.split("\x1f");
            return { hash, shortHash, author, date, subject: rest.join("\x1f") };
          });
          return { branch: target, base: baseRef, count: commits.length, commits };
        }
        case "stashList": {
          const out = await gitOk(root, ["stash", "list", "--pretty=format:%gd" + FIELD_SEP + "%gs" + FIELD_SEP + "%aI" + RECORD_SEP]);
          const stashes = [];
          for (const rec of out.split(RECORD_SEP)) {
            const t = rec.replace(/^\n+/, ""); if (!t.trim()) continue;
            const p = t.split(FIELD_SEP); stashes.push({ ref: p[0], subject: p[1] || "", date: p[2] || "" });
          }
          return { stashes };
        }
        case "stashPush": {
          const args = ["stash", "push"];
          if (pl.includeUntracked === true) args.push("--include-untracked");
          if (pl.staged === true) args.push("--staged");
          if (pl.message && pl.message.trim()) args.push("-m", pl.message.trim());
          const out = await gitOk(root, args);
          return { output: out.trim() };
        }
        case "stashApply": {
          const ref = pl.ref ? requireRef(pl.ref, "ref") : "stash@{0}";
          const args = ["stash", pl.pop === true ? "pop" : "apply", ref];
          const r = await runGit(root, args);
          const combined = (r.stdout + "\n" + r.stderr).trim();
          const conflicted = /CONFLICT/.test(combined);
          if (r.code !== 0 && !conflicted) throw new GitError(combined || "stash apply failed", "git-failed", 409);
          return { ref, conflicted, output: combined };
        }
        case "stashDrop": {
          if (pl.confirm !== true) badRequest("删除贮藏需要 confirm: true 确认");
          const ref = pl.ref ? requireRef(pl.ref, "ref") : "stash@{0}";
          await gitOk(root, ["stash", "drop", ref]);
          return { ref };
        }
        case "tagCreate": {
          const tag = requireRef(pl.name, "name");
          const args = ["tag"];
          if (pl.message && pl.message.trim()) args.push("-a", tag, "-m", pl.message.trim());
          else args.push(tag);
          if (pl.hash) args.push(requireRef(pl.hash, "hash"));
          await gitOk(root, args);
          return { tag };
        }
        case "tagDelete": {
          if (pl.confirm !== true) badRequest("删除标签需要 confirm: true 确认");
          const tag = requireRef(pl.name, "name");
          await gitOk(root, ["tag", "-d", tag]);
          return { deleted: tag };
        }
        default:
          throw new GitError("未知 Git 操作: " + action, "bad-action", 400);
      }
    };
    return readOps.has(action) ? exec() : withWriteLock(root, exec);
  }

  return { runAction };
}

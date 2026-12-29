// Release Center DSH native Host plugin (zero external npm dependencies; Node built-ins only).
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync, execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { createGitWorkspace } from "./git-workspace.js";

export const name = "release-center";
export const inject = ["tools", "webServer"];

async function loadSchemastery() {
  // 1. Standard bare import (works when linked/installed into profile node_modules with peer resolution)
  try {
    const mod = await import("@deepseek-ai/schemastery");
    return mod.default || mod;
  } catch {}
  // 2. Fallback for `link:` local bundles (pnpm does not install node_modules inside linked dirs):
  //    load schemastery ESM entry by file URL from profile node_modules so its own deps (cosmokit) resolve.
  try {
    const home = process.env.USERPROFILE || process.env.HOME || os.homedir();
    if (home) {
      const baseDir = path.join(home, ".dsh", "profiles", process.env.DSH_PROFILE || "desktop", "node_modules", "@deepseek-ai", "schemastery");
      const esmEntry = path.join(baseDir, "lib", "index.mjs");
      if (fs.existsSync(esmEntry)) {
        const { pathToFileURL } = await import("node:url");
        const mod = await import(pathToFileURL(fs.realpathSync(esmEntry)).href);
        return mod.default || mod;
      }
    }
  } catch {}
  return null;
}

const Schema = await loadSchemastery();
function buildConfigSchema(schema) {
  if (!schema) return undefined;
  // IMPORTANT: do NOT use .default(...) here — defaults get materialized into rowConfig and would
  // override ~/.release-center-plugin/config.json values. Leaving fields optional means only values
  // the user explicitly typed into the plugin settings form are present in rowConfig.
  return schema.object({
    repoDir: schema.string().description("release-center 源码目录（留空自动识别内置或相邻仓库）"),
    workspaceDir: schema.string().description("默认本地工程工作区目录（如工程根目录）"),
    dataDir: schema.string().description("数据与产物目录（SQLite、日志、打包产物）"),
    port: schema.number().min(1024).max(65535).description("本地内部服务端口（默认 18765）"),
    pythonBin: schema.string().description("Python 可执行文件路径（需含 fastapi/uvicorn）"),
    defaultBranch: schema.string().description("默认打包分支（如 feat-integration-test）"),
    mavenBin: schema.string().description("Maven 命令或路径"),
    npmBin: schema.string().description("npm 命令或路径"),
    pnpmBin: schema.string().description("pnpm 命令或路径"),
    mavenRepo: schema.string().description("Maven 本地仓库路径（-Dmaven.repo.local）"),
    mavenExtraArgs: schema.array(schema.string()).description("Maven 额外参数（JSON 数组，如 [\"-o\",\"-llr\",\"-T\",\"4\"]）"),
    javaHome: schema.string().description("JAVA_HOME（JDK 根目录）"),
    mavenJvmOpts: schema.string().description("MAVEN_OPTS（如 -Xmx1536m）"),
    mavenTestSkip: schema.boolean().description("打包时是否跳过测试编译与执行（-Dmaven.test.skip=true）"),
    webEnabled: schema.boolean().description("是否启用浏览器网页端（默认开启；关闭后仅使用 DSH 面板与工具）"),
    useMavenSettings: schema.boolean().description("是否使用内置 maven-settings.xml 镜像配置（不填则用配置文件设置）"),
    frontendPm: schema.string().description("前端包管理器 auto / pnpm / npm"),
    frontendBuildScript: schema.string().description("覆盖测试打包脚本名（留空按系统自动选 build:win 或 build）"),
    frontendProdScript: schema.string().description("覆盖生产打包脚本名（留空按系统自动选 prod:win 或 prod）"),
    backendDirName: schema.string().description("后端子目录名（默认 data-platform-server）"),
    frontendDirName: schema.string().description("前端子目录名（默认 data-platform-ui-admin）"),
    autoStart: schema.boolean().description("插件加载时是否自动预热本地打包服务（默认 true）"),
  });
}

const BUNDLE_DIR = path.dirname(fileURLToPath(import.meta.url));
const TOOLS_JSON_PATH = path.join(BUNDLE_DIR, "tools.json");

function safeHome() {
  return process.env.USERPROFILE || process.env.HOME || os.homedir() || process.cwd();
}

function userConfigPath() {
  return process.env.RELEASE_CENTER_PLUGIN_CONFIG || path.join(safeHome(), ".release-center-plugin", "config.json");
}

function readJsonSafe(file, fallback = {}) {
  try {
    if (fs.existsSync(file)) return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {}
  return fallback;
}

function toBool(v, def) {
  if (typeof v === "boolean") return v;
  if (v === undefined || v === null || v === "") return def;
  const s = String(v).toLowerCase().trim();
  if (["1", "true", "yes", "on"].includes(s)) return true;
  if (["0", "false", "no", "off"].includes(s)) return false;
  return def;
}

function toStrList(v) {
  if (Array.isArray(v)) return v.map(String).filter(s => s.trim());
  if (typeof v === "string" && v.trim()) {
    try { const p = JSON.parse(v); if (Array.isArray(p)) return p.map(String); } catch {}
    return process.platform === "win32" ? v.match(/(?:[^\s"]+|"[^"]*")+/g)?.map(s => s.replace(/^"|"$/g, "")) || [] : v.split(/\s+/).filter(Boolean);
  }
  return [];
}

const FIELD_MAP = {
  repoDir: ["repo_dir", "RC_REPO_DIR"],
  workspaceDir: ["workspace_dir", "RC_WORKSPACE_DIR"],
  dataDir: ["data_dir", "RC_DATA_DIR"],
  configDir: ["config_dir", "RC_CONFIG_DIR"],
  staticDir: ["static_dir", "RC_STATIC_DIR"],
  host: ["host", "RC_HOST"],
  port: ["port", "RC_PORT"],
  pythonBin: ["python_bin", "RC_PYTHON_BIN"],
  defaultBranch: ["default_branch", "RC_DEFAULT_BRANCH"],
  mavenBin: ["maven_bin", "RC_MAVEN_BIN"],
  npmBin: ["npm_bin", "RC_NPM_BIN"],
  pnpmBin: ["pnpm_bin", "RC_PNPM_BIN"],
  mavenRepo: ["maven_repo", "RC_MAVEN_REPO"],
  mavenExtraArgs: ["maven_extra_args", "RC_MAVEN_EXTRA_ARGS"],
  mavenJvmOpts: ["maven_jvm_opts", "RC_MAVEN_JVM_OPTS"],
  javaHome: ["java_home", "RC_JAVA_HOME"],
  useMavenSettings: ["use_maven_settings", "RC_USE_MAVEN_SETTINGS"],
  mavenTestSkip: ["maven_test_skip", "RC_MAVEN_TEST_SKIP"],
  webEnabled: ["web_enabled", "RC_WEB_ENABLED"],
  frontendPm: ["frontend_pm", "RC_FRONTEND_PM"],
  frontendBuildScript: ["frontend_build_script", "RC_FRONTEND_BUILD_SCRIPT"],
  frontendProdScript: ["frontend_prod_script", "RC_FRONTEND_PROD_SCRIPT"],
  backendDirName: ["backend_dir_name", "RC_BACKEND_DIR_NAME"],
  frontendDirName: ["frontend_dir_name", "RC_FRONTEND_DIR_NAME"],
};

function resolveEffectiveConfig(rowConfig = {}) {
  const userCfg = readJsonSafe(userConfigPath(), {});
  const bundleDefaultRepo = path.resolve(BUNDLE_DIR, "../..");
  const cfg = {
    repoDir: fs.existsSync(path.join(BUNDLE_DIR, "server", "backend", "app", "main.py")) ? path.join(BUNDLE_DIR, "server") : bundleDefaultRepo,
    workspaceDir: "",
    dataDir: path.join(safeHome(), ".release-center-plugin", "data"),
    configDir: "",
    staticDir: "",
    host: "127.0.0.1",
    port: 18765,
    pythonBin: "",
    defaultBranch: "main-dev",
    mavenBin: "mvn",
    npmBin: "npm",
    pnpmBin: "pnpm",
    mavenRepo: "",
    mavenExtraArgs: [],
    mavenJvmOpts: "",
    javaHome: process.env.JAVA_HOME || "",
    useMavenSettings: true,
    mavenTestSkip: true,
    webEnabled: true,
    frontendPm: "auto",
    frontendBuildScript: "",
    frontendProdScript: "",
    backendDirName: "data-platform-server",
    frontendDirName: "data-platform-ui-admin",
    autoStart: true,
  };
  for (const [camel, [snake, envKey]] of Object.entries(FIELD_MAP)) {
    if (userCfg[snake] !== undefined && userCfg[snake] !== null && userCfg[snake] !== "") cfg[camel] = userCfg[snake];
    const envVal = process.env[envKey];
    if (envVal !== undefined && envVal !== "") cfg[camel] = envVal;
    if (rowConfig[camel] !== undefined && rowConfig[camel] !== null && rowConfig[camel] !== "") cfg[camel] = rowConfig[camel];
  }
  cfg.autoStart = toBool(rowConfig.autoStart, true);
  cfg.useMavenSettings = toBool(cfg.useMavenSettings, true);
  cfg.mavenTestSkip = toBool(cfg.mavenTestSkip, true);
  cfg.webEnabled = toBool(cfg.webEnabled, true);
  cfg.port = Number(cfg.port) || 18765;
  cfg.mavenExtraArgs = toStrList(cfg.mavenExtraArgs);
  cfg.repoDir = path.resolve(String(cfg.repoDir));
  cfg.dataDir = path.resolve(String(cfg.dataDir));
  cfg.configDir = path.resolve(String(cfg.configDir || path.join(cfg.repoDir, "config")));
  cfg.staticDir = path.resolve(String(cfg.staticDir || path.join(cfg.repoDir, "frontend", "dist")));
  if (cfg.workspaceDir) cfg.workspaceDir = path.resolve(String(cfg.workspaceDir));
  return cfg;
}

function envForCore(cfg) {
  const env = { ...process.env };
  for (const k of Object.keys(env)) if (k.toLowerCase() === "path") delete env[k];
  env.Path = process.env.Path || process.env.PATH || "";
  if (process.platform !== "win32") { env.PATH = env.Path; }
  for (const [camel, [, envKey]] of Object.entries(FIELD_MAP)) {
    const val = cfg[camel];
    if (val === undefined || val === null || val === "") continue;
    env[envKey] = Array.isArray(val) ? JSON.stringify(val) : String(val);
  }
  env.PYTHONUTF8 = "1";
  env.PYTHONIOENCODING = "utf-8";
  return env;
}

function resolvePython(cfg) {
  if (cfg.pythonBin) return { cmd: cfg.pythonBin, prefixArgs: [] };
  const candidates = process.platform === "win32"
    ? [["python", []], ["py", ["-3"]], ["python3", []]]
    : [["python3", []], ["python", []]];
  for (const [cmd, prefixArgs] of candidates) {
    try {
      const out = execFileSync(cmd, [...prefixArgs, "-c", "import sys; print(sys.executable)"], { encoding: "utf8", timeout: 15000, windowsHide: true });
      const exe = out.trim().split(/\r?\n/).pop().trim();
      if (exe) return { cmd: exe, prefixArgs: [] };
    } catch {}
  }
  throw new Error("未找到可用的 Python 3 解释器，请在插件 config.pythonBin 中配置 python 可执行文件绝对路径");
}

function publicConfig(cfg) {
  const { pythonBin, ...rest } = cfg;
  return { ...rest, pythonBin: pythonBin || "(auto)" };
}

function createRuntime(rowConfig, gitWorkspace) {
  let serverPromise = null;
  let cachedPython = null;

  function ensureServer() {
    if (serverPromise) return serverPromise;
    serverPromise = new Promise((resolve, reject) => {
      try {
        const cfg = resolveEffectiveConfig(rowConfig);
        const localCore = path.join(BUNDLE_DIR, "core.py");
        const corePath = fs.existsSync(localCore) ? localCore : path.join(cfg.repoDir, "plugin", "core.py");
        if (!fs.existsSync(corePath)) throw new Error("未找到 plugin/core.py: " + corePath);
        if (!cachedPython) cachedPython = resolvePython(cfg);
        const out = execFileSync(cachedPython.cmd, [...cachedPython.prefixArgs, corePath, "ensure"], {
          encoding: "utf8", timeout: 90000, maxBuffer: 16 * 1024 * 1024,
          env: envForCore(cfg), windowsHide: true,
        });
        const parsed = JSON.parse(out.trim().split(/\r?\n/).pop());
        resolve(parsed);
      } catch (err) {
        serverPromise = null;
        cachedPython = null;
        reject(new Error("启动本地打包服务失败: " + (err.stderr || err.message || String(err)).slice(0, 1500)));
      }
    });
    return serverPromise;
  }

  async function api(method, apiPath, { body, query, signal, timeoutMs = 180000 } = {}) {
    const srv = await ensureServer();
    const cfg = resolveEffectiveConfig(rowConfig);
    let url = srv.url.replace(/\/+$/, "") + apiPath;
    if (query) {
      const usp = new URLSearchParams();
      for (const [k, v] of Object.entries(query)) {
        if (v !== undefined && v !== null && v !== "") usp.set(k, String(v));
      }
      const qs = usp.toString();
      if (qs) url += "?" + qs;
    }
    const headers = { Accept: "application/json" };
    // CSRF marker must be present on every non-GET request, even bodyless ones (DELETE / reset)
    headers["x-requested-with"] = "release-center";
    if (body !== undefined) headers["Content-Type"] = "application/json";
    const signals = [AbortSignal.timeout(timeoutMs)];
    if (signal) signals.push(signal);
    const combined = signals.length > 1 && typeof AbortSignal.any === "function" ? AbortSignal.any(signals) : signals[0];
    const resp = await fetch(url, { method, headers, body: body !== undefined ? JSON.stringify(body) : undefined, signal: combined });
    const text = await resp.text();
    if (!resp.ok) {
      let msg = text;
      try { const j = JSON.parse(text); const d = j.detail !== undefined ? j.detail : text; msg = typeof d === "string" ? d : JSON.stringify(d); } catch {}
      throw new Error(`HTTP ${resp.status}: ${msg}`);
    }
    try { return text ? JSON.parse(text) : {}; } catch { return { raw: text }; }
  }

  function loadReposConfig(cfg) {
    return readJsonSafe(path.join(cfg.configDir, "repos.json"), []);
  }

  function normalizeModules(input, available) {
    if (!input || (Array.isArray(input) && input.length === 0)) return null;
    const arr = Array.isArray(input) ? input : [input];
    const orderedIds = available.map(m => m.id);
    const byId = new Set(orderedIds);
    const selected = new Set();
    for (const raw of arr) {
      for (const piece of String(raw).split(",")) {
        const token = piece.trim();
        if (!token) continue;
        if (byId.has(token)) { selected.add(token); continue; }
        let matched = false;
        for (const m of available) {
          const parts = String(m.reactor || "").split(",").map(s => s.trim()).filter(Boolean);
          if (parts.some(p => token === p || p.includes(token) || p.startsWith(token + "/"))) {
            selected.add(m.id); matched = true; break;
          }
        }
        if (!matched) throw new Error(`未知模块 "${token}"，可选模块 id: ${orderedIds.join(", ")}`);
      }
    }
    const result = orderedIds.filter(id => selected.has(id));
    return result.length ? result : null;
  }

  function buildBody(args, sessionWs, projectDefault) {
    const cfg = resolveEffectiveConfig(rowConfig);
    const ws = resolveWs ? resolveWs() : (args.workspace_dir !== undefined ? args.workspace_dir : (sessionWs || cfg.workspaceDir || ""));
    if (!ws || !dirExists(ws)) {
      throw new Error("未找到可用的工作区目录：请传入 workspace_dir（当前项目路径），或在面板「路径与参数配置」里设置默认工作区。已有配置路径不存在时工具不会静默换项目。");
    }
    let backendEnabled = args.backend_enabled !== undefined ? !!args.backend_enabled : true;
    let frontendEnabled = args.frontend_enabled !== undefined ? !!args.frontend_enabled : false;
    const b = (args.backend && typeof args.backend === "object") ? args.backend : {};
    const f = (args.frontend && typeof args.frontend === "object") ? args.frontend : {};
    if (b.enabled !== undefined) backendEnabled = !!b.enabled;
    if (f.enabled !== undefined) frontendEnabled = !!f.enabled;
    const avail = (loadReposConfig(cfg).find(r => r.id === "backend")?.modules) || [];
    const modules = normalizeModules(args.backend_modules ?? b.modules, avail);
    const body = {
      environment: args.environment || "test",
      note: args.note || "",
      workspace_dir: ws || "",
      backend: { enabled: backendEnabled, branch: args.backend_branch || b.branch || projectDefault || cfg.defaultBranch },
      frontend: { enabled: frontendEnabled, branch: args.frontend_branch || f.branch || projectDefault || cfg.defaultBranch },
    };
    const shaB = args.backend_expected_sha || b.expected_sha;
    const shaF = args.frontend_expected_sha || f.expected_sha;
    if (shaB) body.backend.expected_sha = shaB;
    if (shaF) body.frontend.expected_sha = shaF;
    if (modules) body.backend.modules = modules;
    return body;
  }

  async function summarizeTask(task, logTailChars = 0, signal) {
    const srv = await ensureServer();
    const plan = task.plan || {};
    const out = {
      task_id: task.id,
      status: task.status,
      error: task.error || null,
      is_latest_success: !!task.is_latest_success,
      can_delete: !!task.can_delete,
      delete_block_reason: task.delete_block_reason || "",
      created_at: task.created_at,
      started_at: task.started_at,
      finished_at: task.finished_at,
      artifact_dir: task.artifact_dir,
      artifacts: (task.artifacts || []).map(a => ({
        id: a.id, name: a.filename, kind: a.kind, size: a.size, sha256: a.sha256,
        path: path.join(task.artifact_dir || "", a.relative_path || ""),
      })),
      plan_summary: {
        environment: plan.environment,
        local_mode: plan.local_mode,
        workspace_dir: plan.workspace_dir,
        backend: plan.backend ? { branch: plan.backend.branch, short_sha: plan.backend.short_sha, modules: (plan.backend.modules || []).map(m => m.id) } : null,
        frontend: plan.frontend ? { branch: plan.frontend.branch, short_sha: plan.frontend.short_sha } : null,
      },
      web_url: srv.url,
    };
    if (logTailChars > 0 && task.id) {
      try {
        const lg = await api("GET", `/api/builds/${task.id}/log`, { query: { tail_bytes: Math.max(logTailChars, 4096) }, signal });
        const content = lg.content || "";
        out.log_tail = content.length > logTailChars ? content.slice(-logTailChars) : content;
      } catch (e) { out.log_error = String(e.message || e); }
    }
    return out;
  }

  async function waitTask(taskId, timeoutSeconds, pollSeconds, logTailChars, signal) {
    const timeoutMs = Math.max(1000, Math.min(Number(timeoutSeconds) || 45, 3600)) * 1000;
    const pollMs = Math.max(500, Math.min(Number(pollSeconds) || 4, 30)) * 1000;
    const deadline = Date.now() + timeoutMs;
    const TERMINAL = new Set(["success", "failed", "cancelled"]);
    let detail = await api("GET", `/api/builds/${taskId}`, { signal });
    while (!TERMINAL.has(detail.status) && Date.now() < deadline) {
      const waitMs = Math.min(pollMs, Math.max(100, deadline - Date.now()));
      await new Promise((resolve, reject) => {
        const t = setTimeout(() => { cleanup(); resolve(); }, waitMs);
        const onAbort = () => { clearTimeout(t); cleanup(); reject(new Error("构建等待已被取消（构建任务仍在后台运行，可用 rc_build_status 查询或 rc_cancel 取消）")); };
        const cleanup = () => signal && signal.removeEventListener("abort", onAbort);
        if (signal) { if (signal.aborted) return onAbort(); signal.addEventListener("abort", onAbort, { once: true }); }
      });
      detail = await api("GET", `/api/builds/${taskId}`, { signal });
    }
    const done = TERMINAL.has(detail.status);
    const summary = await summarizeTask(detail, done ? logTailChars : Math.min(logTailChars, 1500), signal);
    summary.wait_completed = done;
    if (!done) summary.hint = "构建仍在进行中，可再次调用 rc_wait（timeout_seconds 30~45）或 rc_build_status / rc_logs 查询进度。";
    return summary;
  }

  function callPythonCore(toolName, argsObj) {
    const cfg = resolveEffectiveConfig(rowConfig);
    const localCore = path.join(BUNDLE_DIR, "core.py");
    const corePath = fs.existsSync(localCore) ? localCore : path.join(cfg.repoDir, "plugin", "core.py");
    if (!cachedPython) cachedPython = resolvePython(cfg);
    const out = execFileSync(cachedPython.cmd, [...cachedPython.prefixArgs, corePath, "call", toolName, JSON.stringify(argsObj || {})], {
      encoding: "utf8", timeout: 120000, maxBuffer: 32 * 1024 * 1024,
      env: envForCore(cfg), windowsHide: true,
    });
    return JSON.parse(out.trim());
  }

  function readUserConfigFile() {
    return readJsonSafe(userConfigPath(), {});
  }

  // Attach the resolved project identity to build results so the caller can verify
  // the build targets the intended project before proceeding.
  async function withProjectIdentity(ws, resp, signal) {
    try {
      const prof = await api("GET", "/api/workspace/profile", { query: { workspace_dir: ws || "" }, signal });
      return { ...resp, project: {
        workspace_dir: prof.workspace_dir,
        source: prof.source,
        repos: (prof.repos || []).map((r) => ({ id: r.id, dirName: r.dirName, url: r.url })),
        reminder: "打包前请核对 project.workspace_dir 与 repos 是否为目标项目；不一致请取消并用正确的 workspace_dir 重试",
      } };
    } catch { return resp; }
  }

  // Natural default branch of the target project (discovered repo default / per-project saved default).
  async function projectDefaultBranch(ws, signal) {
    if (!ws) return "";
    try {
      const prof = await api("GET", "/api/workspace/profile", { query: { workspace_dir: ws }, signal });
      return typeof prof.default_branch === "string" ? prof.default_branch : "";
    } catch { return ""; }
  }

  // Resolve the calling session's working directory via the host workingDirectory service
  // (same service official tools use): projected host.cwd -> session header.cwd -> ensure().
  async function resolveSessionCwd(exec, signal) {
    try {
      const agent = exec && exec.agent;
      if (!agent || !workingDirectoryService) return "";
      const session = agent.session;
      const host = workingDirectoryService.host ? workingDirectoryService.host(session) : undefined;
      if (host && host.cwd) return String(host.cwd);
      if (session && session.header && session.header.cwd) return String(session.header.cwd);
      const cwd = await workingDirectoryService.ensure(agent, signal);
      return cwd ? String(cwd) : "";
    } catch { return ""; }
  }

  async function executeTool(name, args = {}, exec = {}) {
    const signal = exec.signal;
    // Prefer the current DSH session working directory (per-project), falling back to configured default.
    const sessionWs = await resolveSessionCwd(exec, signal);
    // Default workspace resolution: explicit arg > session cwd > last used > configured default.
    // Never silently build against a missing directory — fail with guidance instead.
    const resolveWs = () => {
      if (args.workspace_dir !== undefined && String(args.workspace_dir).trim()) return String(args.workspace_dir).trim();
      if (sessionWs && dirExists(sessionWs)) { markWorkspaceUsed(cfg, sessionWs); return sessionWs; }
      const last = lastWorkspacePath(cfg);
      if (last && dirExists(last)) return last;
      if (cfg.workspaceDir && dirExists(cfg.workspaceDir)) return cfg.workspaceDir;
      return "";
    };
    if (name === "rc_service_status") {
      const cfg = resolveEffectiveConfig(rowConfig);
      const srv = await ensureServer();
      const runtime = await api("GET", "/api/runtime", { signal });
      const recent = await api("GET", "/api/builds", { query: { limit: 5 }, signal });
      const rows = Array.isArray(recent) ? recent : (recent.items || []);
      return { ok: true, url: srv.url, started_by_this_call: !!srv.started, config: publicConfig(cfg), runtime, recent_builds: rows.map(t => ({ task_id: t.id, status: t.status })) };
    }
    const cfg = resolveEffectiveConfig(rowConfig);
    switch (name) {
      case "rc_workspace_inspect": {
        const ws = args.workspace_dir !== undefined ? args.workspace_dir : resolveWs();
        return api("GET", "/api/workspace/inspect", { query: { path: ws }, signal });
      }
      case "rc_repos": {
        const reposRaw = loadReposConfig(cfg);
        const policy = readJsonSafe(path.join(cfg.configDir, "branch-policy.json"), {});
        return { repos: reposRaw.map(r => ({ id: r.id, name: r.name, url: r.url, default_branch: r.defaultBranch, modules: (r.modules || []).map(m => ({ id: m.id, label: m.label, reactor: m.reactor, artifact_dir: m.artifactDir })) })), branch_policy: policy, default_workspace_dir: lastWorkspacePath(cfg) || sessionWs || cfg.workspaceDir || "" };
      }
      case "rc_branches":
        return api("GET", `/api/repos/${encodeURIComponent(args.repo_id || "backend")}/refs`, { query: { workspace_dir: args.workspace_dir !== undefined ? args.workspace_dir : resolveWs() }, signal });
      case "rc_preview": {
        const wsPrev = args.workspace_dir !== undefined ? args.workspace_dir : resolveWs();
        const projDefaultPreview = await projectDefaultBranch(wsPrev, signal);
        return withProjectIdentity(wsPrev, await api("POST", "/api/builds/preview", { body: buildBody(args, sessionWs, projDefaultPreview), signal }), signal);
      }
      case "rc_build": {
        const wsBuild = args.workspace_dir !== undefined ? args.workspace_dir : resolveWs();
        const wsBuildFinal = String(wsBuild || "").trim();
        if (wsBuildFinal && dirExists(wsBuildFinal)) markWorkspaceUsed(cfg, wsBuildFinal);
        const projDefaultBuild = await projectDefaultBranch(wsBuildFinal, signal);
        const created = await api("POST", "/api/builds", { body: buildBody(args, sessionWs, projDefaultBuild), signal });
        if (args.wait) return withProjectIdentity(wsBuild, await waitTask(created.id, args.wait_timeout_seconds || 600, args.poll_interval_seconds || 5, args.log_tail_chars || 3000, signal), signal);
        return withProjectIdentity(wsBuild, summarizeTask(await api("GET", `/api/builds/${created.id}`, { signal }), 0, signal), signal);
      }
      case "rc_wait":
        return waitTask(args.task_id, args.timeout_seconds || 45, args.poll_interval_seconds || 4, args.log_tail_chars || 3000, signal);
      case "rc_builds": {
        const items = await api("GET", "/api/builds", { query: { limit: args.limit || 10 }, signal });
        const rows = Array.isArray(items) ? items : (items.items || []);
        const out = [];
        for (const t of rows) out.push(await summarizeTask(t, 0, signal));
        return { items: out };
      }
      case "rc_build_status":
        return summarizeTask(await api("GET", `/api/builds/${args.task_id}`, { signal }), Number(args.log_tail_chars || 0), signal);
      case "rc_logs": {
        const query = args.offset !== undefined && args.offset !== null ? { offset: Number(args.offset) } : { tail_bytes: Number(args.tail_bytes || 32768) };
        return api("GET", `/api/builds/${args.task_id}/log`, { query, signal });
      }
      case "rc_cancel":
        return summarizeTask(await api("POST", `/api/builds/${args.task_id}/cancel`, { body: {}, signal }), 0, signal);
      case "rc_open_artifacts":
        return api("POST", `/api/builds/${args.task_id}/open-artifacts`, { body: { target: args.target || "folder" }, signal });
      case "rc_delete_build": {
        const taskId = String(args.task_id || "").trim();
        if (!taskId) throw new Error("task_id 不能为空");
        return api("DELETE", `/api/builds/${encodeURIComponent(taskId)}`, { body: {}, signal });
      }
      case "rc_config_get": {
        const eff = resolveEffectiveConfig(rowConfig);
        return { config_file: userConfigPath(), effective: publicConfig(eff), file_values: readUserConfigFile(), plugin_row_config: rowConfig || {} };
      }
      case "rc_config_set": {
        const res = callPythonCore("rc_config_set", args);
        if (res && res.ok) {
          // Reset cached server promise so subsequent calls re-discover service on updated port/dataDir
          serverPromise = null;
        }
        return res;
      }
      case "rc_policy_get": {
        const eff = resolveEffectiveConfig(rowConfig);
        const policyFile = path.join(eff.configDir, "branch-policy.json");
        return { policy: readJsonSafe(policyFile, {}), policy_file: policyFile };
      }
      case "rc_policy_set":
        return api("PUT", "/api/policy", { body: args.policy && typeof args.policy === "object" ? args.policy : args, signal });
      case "rc_project_repos": {
        const ws = args.workspace_dir !== undefined ? args.workspace_dir : resolveWs();
        const act = args.action || "get";
        if (act === "save") {
          const body = { workspace_dir: ws };
          if (Array.isArray(args.repos)) body.repos = args.repos;
          if (typeof args.default_branch === "string" && args.default_branch.trim()) body.default_branch = args.default_branch.trim();
          return api("PUT", "/api/workspace/profile", { body, signal });
        }
        if (act === "set_default_branch") return api("PUT", "/api/workspace/profile", { body: { workspace_dir: ws, default_branch: String(args.default_branch || "").trim() }, signal });
        if (act === "reset") return api("DELETE", "/api/workspace/profile", { query: { workspace_dir: ws }, signal });
        return api("GET", "/api/workspace/profile", { query: { workspace_dir: ws }, signal });
      }
      case "rc_git_log":
        return gitWorkspace.runAction("log", args || {});
      case "rc_git_branches":
        return gitWorkspace.runAction("branches", args || {});
      case "rc_git_diff":
        return gitWorkspace.runAction("diff", args || {});
      case "rc_git_commit_detail":
        return gitWorkspace.runAction("commitDetail", args || {});
      default:
        throw new Error("未知工具: " + name);
    }
  }

  return { ensureServer, executeTool };
}

let workingDirectoryService = null;

function dirExists(p) { try { return !!p && fs.statSync(p).isDirectory(); } catch { return false; } }

function lastWorkspacePath(cfg) {
  try { return fs.readFileSync(path.join(cfg.dataDir, ".last-workspace"), "utf8").trim() || ""; } catch { return ""; }
}

function markWorkspaceUsed(cfg, ws) {
  try { fs.mkdirSync(cfg.dataDir, { recursive: true }); fs.writeFileSync(path.join(cfg.dataDir, ".last-workspace"), String(ws || ""), "utf8"); } catch {}
}

function readGuardPolicy(config) {
  try {
    const cfg = resolveEffectiveConfig(config || {});
    const policy = readJsonSafe(path.join(cfg.configDir, "branch-policy.json"), {});
    return {
      productionBranch: policy.productionBranch,
      integrationBranches: policy.independentBranches,
      archivePrefixes: policy.archivePrefixes,
    };
  } catch {
    return {};
  }
}

export function apply(ctx, config = {}) {
  try { ctx.inject(["workingDirectory"], (scope) => { workingDirectoryService = scope.workingDirectory || null; }); } catch {}
  const specs = JSON.parse(fs.readFileSync(TOOLS_JSON_PATH, "utf8"));
  const gitWorkspace = createGitWorkspace(() => Object.assign({}, config || {}, { guard: readGuardPolicy(config) }));
  const runtime = createRuntime(config, gitWorkspace);
  const disposers = [];
  for (const spec of specs) {
    const timeoutMs = spec.name === "rc_build" ? 3700 * 1000 : (spec.name === "rc_wait" ? 3700 * 1000 : 120 * 1000);
    const tool = {
      name: spec.name,
      description: spec.description,
      parameters: spec.inputSchema,
      timeoutMs,
      output: {
        schema: { type: "object", additionalProperties: true },
        render(_args, value) {
          return [{ type: "text", text: typeof value === "string" ? value : JSON.stringify(value, null, 2) }];
        },
      },
      async execute(args, exec) {
        return await runtime.executeTool(spec.name, args || {}, exec || {});
      },
    };
    disposers.push(ctx.tools.register(tool));
  }
  ctx.effect(() => () => { for (const dispose of disposers.splice(0)) { try { dispose && dispose(); } catch {} } }, "release-center: unregister tools");

  const allowedTools = new Set(specs.map(s => s.name));
  const handleHttp = async (req, res) => {
    const send = (status, payload) => {
      const text = JSON.stringify(payload);
      res.writeHead(status, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "content-length": Buffer.byteLength(text) });
      res.end(text);
    };
    // Same trust fence pattern as DSH built-in HTTP routes: loopback or same-origin browser only
    const hostHeader = String(req.headers.host || "");
    const hostname = hostHeader.replace(/^\[/, "").replace(/\]:\d+$/, "").replace(/:\d+$/, "");
    const loopback = hostname === "localhost" || hostname === "127.0.0.1" || hostname === "::1" || hostname === "0.0.0.0" || hostname.startsWith("127.") || (hostHeader === "" );
    const site = req.headers["sec-fetch-site"];
    if (!loopback && site !== "same-origin" && site !== "same-site") {
      send(403, { ok: false, error: "forbidden: cross-origin request rejected" });
      return;
    }
    if (req.method !== "POST") { send(405, { ok: false, error: "POST required" }); return; }
    try {
      const chunks = [];
      let size = 0;
      for await (const chunk of req) {
        size += chunk.length;
        if (size > 4 * 1024 * 1024) { send(413, { ok: false, error: "payload too large" }); return; }
        chunks.push(chunk);
      }
      const raw = Buffer.concat(chunks).toString("utf8").trim();
      const body = raw ? JSON.parse(raw) : {};
      const pathname = new URL(req.url || "/", "http://dsh.internal").pathname;
      const methodName = pathname.slice(pathname.lastIndexOf("/") + 1);
      if (methodName === "dashboard") {
        const [cfgInfo, repos, svcStatus] = await Promise.all([
          runtime.executeTool("rc_config_get", {}, {}),
          runtime.executeTool("rc_repos", {}, {}),
          runtime.executeTool("rc_service_status", {}, {}),
        ]);
        let wsInspect = null;
        const wsDir = (body && typeof body.workspace_dir === "string") ? body.workspace_dir : (cfgInfo?.effective?.workspaceDir || "");
        if (wsDir) {
          try { wsInspect = await runtime.executeTool("rc_workspace_inspect", { workspace_dir: wsDir }, {}); } catch (e) { wsInspect = { error: String(e.message || e) }; }
        }
        let branchLists = { backend: [], frontend: [] };
        try {
          const [bb, fb] = await Promise.all([
            runtime.executeTool("rc_branches", { repo_id: "backend", workspace_dir: wsDir || "" }, {}),
            runtime.executeTool("rc_branches", { repo_id: "frontend", workspace_dir: wsDir || "" }, {}),
          ]);
          branchLists = { backend: (bb && bb.branches) || [], frontend: (fb && fb.branches) || [] };
        } catch (e) { branchLists.error = String(e && e.message || e); }
        send(200, { ok: true, data: { config: cfgInfo, repos, service: svcStatus, workspace: wsInspect, branches: branchLists, webConsoleUrl: svcStatus.url } });
        return;
      }
      if (methodName === "git") {
        const action = String(body.action || "");
        const allowedGitActions = new Set([
          "summary", "branches", "log", "commitDetail", "diff",
          "stage", "unstage", "discard", "commit",
          "checkout", "branchCreate", "branchDelete", "branchRename",
          "merge", "mergeAbort", "branchIncoming", "updateBranch", "syncBranch", "syncAllBranches", "deleteRemoteBranch", "rebase", "rebaseAbort",
          "cherryPick", "revert", "reset", "fetch", "pull", "push",
          "stashList", "stashPush", "stashApply", "stashDrop",
          "tagCreate", "tagDelete",
        ]);
        if (!allowedGitActions.has(action)) { send(400, { ok: false, error: "unknown git action: " + action }); return; }
        const payload = (body.payload && typeof body.payload === "object") ? body.payload : {};
        // If row config has workspaceDir configured, expose it to resolveRoot via a scoped wrapper
        const effCfg = resolveEffectiveConfig(config || {});
        const wsPayload = Object.assign({ workspace_dir: effCfg.workspaceDir || "" }, payload);
        const data = await gitWorkspace.runAction(action, wsPayload);
        send(200, { ok: true, data });
        return;
      }
      if (methodName === "execute") {
        const tool = String(body.tool || "");
        if (!allowedTools.has(tool)) { send(400, { ok: false, error: "unknown tool: " + tool }); return; }
        const data = await runtime.executeTool(tool, body.args || {}, {});
        send(200, { ok: true, data });
        return;
      }
      send(404, { ok: false, error: "not found" });
    } catch (err) {
      send(200, { ok: false, error: String(err && err.message ? err.message : err) });
    }
  };
  if (ctx.webServer && typeof ctx.webServer.register === "function") {
    ctx.effect(() => ctx.webServer.register({ kind: "prefix", path: "/dsh-release-center/api", handler: handleHttp }), "release-center: http api");
  }
  if (config.autoStart !== false) {
    runtime.ensureServer().catch(err => {
      const msg = err && err.message ? err.message : String(err);
      if (ctx.logger && typeof ctx.logger.warn === "function") ctx.logger.warn("[release-center] autoStart warning: " + msg);
    });
  }
}


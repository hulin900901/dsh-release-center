// Release Center web Git bridge runner (Node, zero external deps).
// Usage: node git_bridge_runner.mjs <path-to-git-workspace.js>
// Reads one JSON request from stdin: { action, payload, settings } and writes one JSON response.
import { pathToFileURL } from "node:url";

let raw = "";
for await (const chunk of process.stdin) raw += chunk;
let request;
try { request = JSON.parse(raw || "{}"); } catch (err) {
  process.stdout.write(JSON.stringify({ ok: false, error: "invalid bridge request: " + (err && err.message || err), status: 400 }));
  process.exit(0);
}
const wsPath = process.argv[2];
try {
  const { createGitWorkspace } = await import(pathToFileURL(wsPath).href);
  const workspace = createGitWorkspace(() => request.settings || {});
  const data = await workspace.runAction(request.action, request.payload || {});
  process.stdout.write(JSON.stringify({ ok: true, data }));
} catch (err) {
  process.stdout.write(JSON.stringify({
    ok: false,
    error: err && err.message ? err.message : String(err),
    code: err && err.code ? err.code : "git-failed",
    status: err && Number.isFinite(Number(err.status)) ? Number(err.status) : 400,
  }));
}
process.exit(0);

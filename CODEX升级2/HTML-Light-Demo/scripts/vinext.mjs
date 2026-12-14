import { execFileSync, spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { delimiter, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const supported = (version) => {
  const [major, minor] = version.replace(/^v/, "").split(".").map(Number);
  return major > 22 || (major === 22 && minor >= 13);
};

if (!supported(process.versions.node)) {
  // Reuse Codex's bundled Node when Windows npm.cmd pins an older system runtime.
  let candidates = [];
  if (process.platform === "win32") {
    try {
      const installed = execFileSync("powershell.exe", ["-NoProfile", "-NonInteractive", "-Command",
        "Get-AppxPackage -Name 'OpenAI.CodexPrimaryRuntime*' | Sort-Object Version -Descending | Select-Object -ExpandProperty InstallLocation",
      ], { encoding: "utf8", windowsHide: true, timeout: 10000 });
      candidates = installed.trim().split(/\r?\n/).filter(Boolean)
        .map((directory) => join(directory, "dependencies/node/bin/node.exe"));
    } catch {
      // The error below also covers hosts without access to bundled runtimes.
    }
  }
  const runtime = candidates.find((candidate) => {
    if (!existsSync(candidate)) return false;
    try {
      return supported(execFileSync(candidate, ["--version"], { encoding: "utf8", windowsHide: true }).trim());
    } catch {
      return false;
    }
  });
  if (!runtime) {
    console.error("HTML-Light-Demo requires Node.js 22.13 or newer. Please select a supported Node runtime.");
    process.exit(1);
  }
  console.log(`Using Node.js: ${runtime}`);
  const child = spawnSync(runtime, [fileURLToPath(import.meta.url), ...process.argv.slice(2)], {
    stdio: "inherit",
    env: { ...process.env, PATH: `${dirname(runtime)}${delimiter}${process.env.PATH ?? ""}` },
    windowsHide: true,
  });
  if (child.error) console.error(child.error.message);
  process.exit(child.status ?? 1);
}

process.env.WRANGLER_LOG_PATH ??= ".wrangler/wrangler.log";
const cli = new URL("../node_modules/vinext/dist/cli.js", import.meta.url);
if (!existsSync(cli)) {
  console.error("Dependencies are missing. Run npm ci with Node.js 22.13 or newer first.");
  process.exit(1);
}
process.argv[1] = fileURLToPath(cli);
await import(cli.href);

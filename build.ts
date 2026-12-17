/// <reference lib="deno.window" />
/// <reference path="./docs/phoenix.d.ts" />

import manifest from "./manifest.ts";

function formatBanner(m: Phoenix.Manifest): string {
  const lines: string[] = [
    `// @description ${m.description}`,
    `// @version ${m.version}`,
    `// @author ${m.author}`,
  ];
  if (m.platform !== undefined) {
    const platforms = Array.isArray(m.platform) ? m.platform.join(" ") : m.platform;
    lines.push(`// @platform ${platforms}`);
  }
  if (m.enabled === false) {
    lines.push("// @enabled false");
  }
  if (m.warning) {
    lines.push(`// @warning ${m.warning}`);
  }
  if (m.unlisted) {
    lines.push("// @unlisted");
  }
  if (m.minSunbird) {
    lines.push(`// @min-sunbird ${m.minSunbird}`);
  }
  if (m.minDiscord) {
    lines.push(`// @min-discord ${m.minDiscord}`);
  }
  if (m.restart) {
    lines.push("// @restart");
  }
  if (m.permissions && m.permissions.length > 0) {
    lines.push(`// @permissions ${m.permissions.join(" ")}`);
  }
  return `${lines.join("\n")}\n`;
}

interface ExternalEntry {
  name: string;
  description: string;
  format: "js";
  url: string;
  sha256: string;
  warning?: string;
  platform?: Phoenix.PluginPlatform | readonly Phoenix.PluginPlatform[];
}

async function sha256Hex(bytes: Uint8Array): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new Uint8Array(bytes));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

const here = new URL(".", import.meta.url);
const distDir = new URL("./dist/", import.meta.url);
const outPath = new URL("./dist/translate-plus.js", import.meta.url);
const externalPath = new URL("./dist/external.json", import.meta.url);

Deno.mkdirSync(distDir, { recursive: true });

const result = new Deno.Command("deno", {
  args: [
    "bundle",
    "--format",
    "iife",
    "--platform",
    "browser",
    "--no-remote",
    "--no-npm",
    "src/index.ts",
  ],
  cwd: here,
  stdout: "piped",
  stderr: "inherit",
}).outputSync();

if (!result.success) {
  Deno.exit(result.code);
}

const js = new TextDecoder().decode(result.stdout);
const out = `${formatBanner(manifest)}${js}`;
const outBytes = new TextEncoder().encode(out);
Deno.writeFileSync(outPath, outBytes);

const entry: ExternalEntry = {
  name: "translate-plus",
  description: manifest.description,
  format: "js",
  url: "translate-plus.js",
  sha256: await sha256Hex(outBytes),
};
if (manifest.warning) {
  entry.warning = manifest.warning;
}
if (manifest.platform !== undefined) {
  entry.platform = manifest.platform;
}
Deno.writeTextFileSync(externalPath, `${JSON.stringify([entry], null, 2)}\n`);

console.log(`Built ${outPath.pathname} (${outBytes.length} bytes)`);
console.log(`Built ${externalPath.pathname} (sha256: ${entry.sha256})`);

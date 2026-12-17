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

const here = new URL(".", import.meta.url);
const distDir = new URL("./dist/", import.meta.url);
const outPath = new URL("./dist/translate-plus.js", import.meta.url);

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
Deno.writeTextFileSync(outPath, out);
console.log(`Built ${outPath.pathname} (${out.length} bytes)`);

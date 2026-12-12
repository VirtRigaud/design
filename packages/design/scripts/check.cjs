#!/usr/bin/env node
// Fails when:
//   1. a generated file differs from what tokens.json produces (someone edited it by hand, or forgot `npm run build`);
//   2. a text pair named in tokens.json's contrast rules drops under its floor, in either theme;
//   3. a page at the repo root, or the vanilla stylesheet, paints with a hex colour instead of var(--token);
//   4. a page uses a var(--name) that tokens.css does not define.
"use strict";
const fs = require("fs");
const path = require("path");
const { generate, loadTokens, tokenNames, root } = require("./build.cjs");

const repo = path.join(root, "..", "..");
const t = loadTokens();
const problems = [];

for (const [name, content] of Object.entries(generate(t))) {
  const file = path.join(root, name);
  if (!fs.existsSync(file) || fs.readFileSync(file, "utf8") !== content)
    problems.push(`${name} is out of date: run \`npm run build\``);
}

const lum = (hex) => {
  const h = hex.replace("#", "").slice(0, 6);
  const [r, g, b] = [0, 2, 4]
    .map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};
const report = [];
for (const mode of ["light", "dark"]) {
  for (const [fg, bg, floor] of t.rules.contrast ?? []) {
    const r = ratio(t.themes[mode][fg], t.themes[mode][bg]);
    report.push(`${mode.padEnd(5)} ${fg.padEnd(11)} on ${bg.padEnd(11)} ${r.toFixed(2).padStart(5)} (>= ${floor})`);
    if (r < floor) problems.push(`${mode}: ${fg} on ${bg} is ${r.toFixed(2)}:1, under ${floor}:1`);
  }
}
for (const [fg, bg, floor] of t.rules.statusContrast ?? []) {
  const r = ratio(t.color.status[fg], t.color.status[bg]);
  report.push(`both  status-${fg} on status-${bg} ${r.toFixed(2)} (>= ${floor})`);
  if (r < floor) problems.push(`status-${fg} on status-${bg} is ${r.toFixed(2)}:1, under ${floor}:1`);
}

const names = tokenNames(t);
const pages = fs
  .readdirSync(repo)
  .filter((f) => f.endsWith(".html"))
  .map((f) => path.join(repo, f));
pages.push(path.join(root, "src/styles/components.css"));
for (const file of pages) {
  if (!fs.existsSync(file)) continue;
  const rel = path.relative(repo, file);
  // Ignore inline SVG data and the logo <img> sources: the mark's own colours live in assets/logos.
  const text = fs.readFileSync(file, "utf8").replace(/<svg[\s\S]*?<\/svg>/g, "");
  for (const m of text.matchAll(/#[0-9A-Fa-f]{3,8}\b/g)) {
    const before = text.slice(Math.max(0, m.index - 12), m.index);
    if (/href="?$|url\($|&$/.test(before)) continue;
    problems.push(`${rel}: hex colour ${m[0]}; paint with var(--token)`);
  }
  for (const m of text.matchAll(/var\(--([a-z0-9-]+)/g)) {
    if (!names.has(m[1]) && !m[1].startsWith("vr-") && !m[1].endsWith("-"))
      problems.push(`${rel}: var(--${m[1]}) is not a token`);
  }
}

if (process.argv.includes("--report")) console.log(report.join("\n"));
if (problems.length) {
  console.error(problems.map((p) => `✗ ${p}`).join("\n"));
  process.exit(1);
}
console.log(`tokens ok: ${report.length} contrast pairs, ${pages.length} pages checked`);

#!/usr/bin/env node
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const ROOT = process.cwd();
const SKIP_DIRS = new Set(["node_modules", ".next", ".git", "dist", "out", "coverage"]);

const HEX = /#[0-9a-fA-F]{3,8}\b/;
const RGB_HSL = /\b(?:rgb|hsl)a?\s*\(/;
const ARBITRARY = /\[(?:#[0-9a-fA-F]{3,8}\b|[\d.]+(?:px|rem|em)\b)/;
const IMPORTANT = /!important\b/;
const STYLE_VISUAL =
  /style=\{\{[\s\S]*?\b(?:color|background|padding|margin|fontSize)\b[\s\S]*?\}\}/g;
const ONCLICK = /\bonClick\s*=/;

const hits = [];

function skipFile(rel) {
  const parts = rel.split(sep);
  if (parts.some((p) => SKIP_DIRS.has(p))) return true;
  if (parts.at(-1) === "globals.css") return true;
  const uiIdx = parts.indexOf("components");
  if (uiIdx !== -1 && parts[uiIdx + 1] === "ui") return true;
  return false;
}

function walk(dir, acc = []) {
  for (const name of readdirSync(dir)) {
    if (SKIP_DIRS.has(name)) continue;
    const abs = join(dir, name);
    const st = statSync(abs);
    if (st.isDirectory()) walk(abs, acc);
    else if (/\.(tsx|css)$/.test(name)) acc.push(abs);
  }
  return acc;
}

function lineCol(source, index) {
  const pre = source.slice(0, index);
  const line = pre.split("\n").length;
  const col = pre.length - pre.lastIndexOf("\n");
  return { line, col };
}

function addHit(rel, index, source, rule, match) {
  const { line, col } = lineCol(source, index);
  const snippet = match.replace(/\s+/g, " ").trim().slice(0, 80);
  hits.push({ rel, line, col, rule, snippet });
}

function scanLineRules(rel, source) {
  const lines = source.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const text = lines[i];
    const checks = [
      ["raw-hex", HEX],
      ["rgb/hsl", RGB_HSL],
      ["arbitrary-value", ARBITRARY],
      ["!important", IMPORTANT],
    ];
    for (const [rule, re] of checks) {
      re.lastIndex = 0;
      const m = re.exec(text);
      if (m) {
        addHit(rel, offsetOfLine(lines, i) + m.index, source, rule, m[0]);
      }
    }
  }
}

function offsetOfLine(lines, lineIdx) {
  let n = 0;
  for (let i = 0; i < lineIdx; i++) n += lines[i].length + 1;
  return n;
}

function scanStyle(rel, source) {
  STYLE_VISUAL.lastIndex = 0;
  let m;
  while ((m = STYLE_VISUAL.exec(source))) {
    addHit(rel, m.index, source, "inline-style", m[0]);
  }
}

function openingTagAt(source, index) {
  let i = index;
  while (i >= 0) {
    if (source[i] === "<" && /[A-Za-z]/.test(source[i + 1] ?? "")) {
      let j = i + 1;
      let quote = null;
      let brace = 0;
      while (j < source.length) {
        const ch = source[j];
        if (quote) {
          if (ch === quote && source[j - 1] !== "\\") quote = null;
        } else if (ch === '"' || ch === "'" || ch === "`") {
          quote = ch;
        } else if (ch === "{") {
          brace += 1;
        } else if (ch === "}") {
          brace = Math.max(0, brace - 1);
        } else if (ch === ">" && brace === 0) {
          return source.slice(i, j + 1);
        }
        j += 1;
      }
      return source.slice(i);
    }
    i -= 1;
  }
  return null;
}

function scanOnClick(rel, source) {
  if (!source.endsWith(".tsx") && !rel.endsWith(".tsx")) return;
  const re = ONCLICK;
  let idx = 0;
  while (idx < source.length) {
    const slice = source.slice(idx);
    const m = slice.match(re);
    if (!m || m.index === undefined) break;
    const abs = idx + m.index;
    const tag = openingTagAt(source, abs);
    if (tag && !tag.includes("focus-visible:")) {
      addHit(rel, abs, source, "onclick-without-focus-visible", m[0].trim());
    }
    idx = abs + m[0].length;
  }
}

const files = walk(ROOT).filter((abs) => !skipFile(relative(ROOT, abs)));

for (const abs of files) {
  const rel = relative(ROOT, abs);
  const source = readFileSync(abs, "utf8");
  scanLineRules(rel, source);
  scanStyle(rel, source);
  scanOnClick(rel, source);
}

hits.sort((a, b) => a.rel.localeCompare(b.rel) || a.line - b.line || a.col - b.col);

if (hits.length === 0) {
  console.log("check-tokens: clean");
  process.exit(0);
}

const byRule = new Map();
for (const h of hits) {
  byRule.set(h.rule, (byRule.get(h.rule) ?? 0) + 1);
}

console.log(`check-tokens: ${hits.length} hits in ${new Set(hits.map((h) => h.rel)).size} files\n`);
for (const [rule, n] of [...byRule.entries()].sort()) {
  console.log(`  ${n.toString().padStart(4)}  ${rule}`);
}
console.log("");
for (const h of hits) {
  console.log(`${h.rel}:${h.line}:${h.col}  ${h.rule}  ${h.snippet}`);
}

process.exit(1);

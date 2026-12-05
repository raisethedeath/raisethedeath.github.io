#!/usr/bin/env node
// Generate category index pages and the papers overview from the note files.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve("docs");
const PAPERS = path.join(ROOT, "papers");

const CATEGORIES = [
  ["active-matter", "活性物质与集体运动"],
  ["ants", "蚂蚁与生物集体行为"],
  ["active-biology", "细菌与生物物理"],
  ["glass-jamming", "玻璃、阻塞与颗粒物质"],
  ["fracture-elasticity", "断裂、位错与弹性"],
  ["statistical-physics", "统计物理与随机过程"],
  ["quantum-condensed", "量子与凝聚态"],
  ["soft-matter", "软物质"],
  ["concepts", "概念、综述与索引"],
  ["ai-ml", "AI / LLM"],
  ["misc", "其他"],
];

function titleOf(file) {
  return path.basename(file, ".md");
}

function esc(s) {
  return s.replace(/\[/g, "\\[").replace(/\]/g, "\\]");
}

const rows = [];
let total = 0;
for (const [slug, label] of CATEGORIES) {
  const dir = path.join(PAPERS, slug);
  if (!fs.existsSync(dir)) continue;
  const notes = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md") && f !== "index.md")
    .map((f) => ({ file: f, title: titleOf(path.join(dir, f)) }))
    .sort((a, b) => a.title.localeCompare(b.title, "zh"));
  total += notes.length;
  const lines = [`# ${label}（${notes.length} 篇）`, ""];
  for (const n of notes) lines.push(`- [${esc(n.title)}](<${n.file}>)`);
  lines.push("");
  fs.writeFileSync(path.join(dir, "index.md"), lines.join("\n"), "utf8");
  rows.push({ slug, label, count: notes.length });
}

const idx = ["# 论文总览", "", `共 **${total}** 篇。`, "", "| 领域 | 篇数 |", "|---|---:|"];
for (const r of rows) {
  idx.push(`| [${r.label}](<${r.slug}/index.md>) | ${r.count} |`);
}
idx.push("");
fs.writeFileSync(path.join(PAPERS, "index.md"), idx.join("\n"), "utf8");

const home = [
  "# Paper Notes",
  "",
  "物理、软物质、活性物质、统计物理文献笔记。",
  "",
  `- [论文总览（${total} 篇）](<papers/index.md>)`,
  "",
];
fs.writeFileSync(path.join(ROOT, "index.md"), home.join("\n"), "utf8");

console.log(`total=${total}`);
for (const r of rows) console.log(`${r.slug}\t${r.count}`);

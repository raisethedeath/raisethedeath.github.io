#!/usr/bin/env node
// Convert Obsidian wikilinks/embeds to standard Markdown for the published
// paper notes. Only files under docs/papers (and docs/index.md) are rewritten.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve("docs");
const PUBLISHED_PREFIX = "papers/";

const IMAGE_EXT = new Set([".png", ".jpg", ".jpeg", ".gif", ".svg", ".webp", ".avif"]);
const FILE_EXT = new Set([
  ...IMAGE_EXT,
  ".pdf", ".mp4", ".webm", ".zip", ".csv", ".json", ".txt", ".excalidraw",
]);

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

const files = walk(ROOT);
const noteMap = new Map(); // basename (no .md) -> [rel]
const fileMap = new Map(); // basename -> [rel]
for (const abs of files) {
  const rel = path.relative(ROOT, abs).split(path.sep).join("/");
  const base = path.basename(rel);
  if (base.endsWith(".md")) {
    const name = base.slice(0, -3);
    if (!noteMap.has(name)) noteMap.set(name, []);
    noteMap.get(name).push(rel);
  } else {
    if (!fileMap.has(base)) fileMap.set(base, []);
    fileMap.get(base).push(rel);
  }
}

const isPublished = (rel) => rel.startsWith(PUBLISHED_PREFIX) || rel === "index.md";

function relLink(fromRel, toRel) {
  return path
    .relative(path.dirname(path.join(ROOT, fromRel)), path.join(ROOT, toRel))
    .split(path.sep)
    .join("/");
}

function pick(list, preferPublished = false) {
  if (!list || list.length === 0) return null;
  if (preferPublished) {
    const pub = list.find((p) => isPublished(p));
    if (pub) return pub;
  }
  // Prefer the shortest path for stability.
  return [...list].sort((a, b) => a.length - b.length)[0];
}

function parseInner(inner) {
  const pipe = inner.indexOf("|");
  const head = pipe === -1 ? inner : inner.slice(0, pipe);
  const alias = pipe === -1 ? "" : inner.slice(pipe + 1).trim();
  const hash = head.indexOf("#");
  const target = (hash === -1 ? head : head.slice(0, hash)).trim();
  const heading = hash === -1 ? "" : head.slice(hash + 1).trim();
  return { target, heading, alias };
}

function imageTag(src, alt, size) {
  if (!size) return `![${alt}](<${src}>)`;
  const m = size.match(/^(\d+)(?:x(\d+))?$/);
  if (!m) return `![${alt}](<${src}>)`;
  const width = m[1];
  const height = m[2] ? ` height="${m[2]}"` : "";
  return `<img src="${src}" alt="${alt}" width="${width}"${height}>`;
}

function convertLine(line, fromRel) {
  // Skip inline code spans: only touch the text outside backticks.
  const parts = line.split(/(`[^`]*`)/g);
  for (let i = 0; i < parts.length; i += 2) {
    parts[i] = parts[i]
      .replace(/!\[\[([^\]]+)\]\]/g, (whole, inner) => {
        const { target, heading, alias } = parseInner(inner);
        if (!target) return whole;
        const base = path.basename(target);
        const ext = path.extname(base).toLowerCase();
        if (FILE_EXT.has(ext)) {
          const hit = pick(fileMap.get(base));
          if (!hit) return alias || base;
          const rel = relLink(fromRel, hit);
          if (IMAGE_EXT.has(ext)) {
            const alt = alias && !/^\d+(x\d+)?$/.test(alias) ? alias : base;
            return imageTag(rel, alt, alias);
          }
          return `[${alias || base}](<${rel}>)`;
        }
        const hit = pick(noteMap.get(base));
        if (!hit) return alias || base;
        const rel = relLink(fromRel, hit);
        const label = alias || base;
        if (!isPublished(hit)) return label;
        return `[${label}](<${rel}${heading ? "#" + heading : ""}>)`;
      })
      .replace(/\[\[([^\]]+)\]\]/g, (whole, inner) => {
        const { target, heading, alias } = parseInner(inner);
        if (!target) {
          const label = alias || heading;
          return label ? `[${label}](#${heading})` : whole;
        }
        const base = path.basename(target);
        const ext = path.extname(base).toLowerCase();
        if (FILE_EXT.has(ext)) {
          const hit = pick(fileMap.get(base));
          if (!hit) return alias || base;
          const rel = relLink(fromRel, hit);
          return `[${alias || base}](<${rel}>)`;
        }
        const hit = pick(noteMap.get(base));
        if (!hit) return alias || base;
        const label = alias || base;
        if (!isPublished(hit)) return label;
        const rel = relLink(fromRel, hit);
        return `[${label}](<${rel}${heading ? "#" + heading : ""}>)`;
      });
  }
  return parts.join("");
}

let changed = 0;
let touched = 0;
for (const abs of files) {
  const rel = path.relative(ROOT, abs).split(path.sep).join("/");
  if (!isPublished(rel) || !rel.endsWith(".md")) continue;
  const text = fs.readFileSync(abs, "utf8");
  const lines = text.split(/\r?\n/);
  let fence = null;
  const out = lines.map((line) => {
    const m = line.match(/^\s*(```+|~~~+)/);
    if (m) {
      if (!fence) fence = m[1][0];
      else if (m[1][0] === fence) fence = null;
      return line;
    }
    if (fence) return line;
    return convertLine(line, rel);
  });
  const next = out.join("\n");
  touched++;
  if (next !== text) {
    fs.writeFileSync(abs, next, "utf8");
    changed++;
  }
}
console.log(`scanned=${touched} changed=${changed} notes=${noteMap.size} files=${fileMap.size}`);

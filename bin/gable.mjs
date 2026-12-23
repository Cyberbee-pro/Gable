#!/usr/bin/env node
// Gable: install, check, index and pack a collection of agent skills.
// Zero dependencies. Node >= 18.
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import readline from "node:readline/promises";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SKILLS = path.join(ROOT, "skills");
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
const NAME_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const MANIFEST = ".gable-manifest.json";
const TTY = process.stdout.isTTY && !process.env.NO_COLOR;
const C = TTY ? { r: "\x1b[31m", y: "\x1b[33m", g: "\x1b[32m", d: "\x1b[2m", b: "\x1b[1m", x: "\x1b[0m" } : { r: "", y: "", g: "", d: "", b: "", x: "" };

// ---------- args ----------
const BOOL = new Set(["force", "dry-run", "link", "strict", "json", "fix-names", "all", "help", "yes", "version"]);
function parseArgs(argv) {
  const a = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const t = argv[i];
    if (t === "-g") a.scope = "global";
    else if (t === "-n") a["dry-run"] = true;
    else if (t === "-t") a.target = argv[++i];
    else if (t.startsWith("-t=")) a.target = t.slice(3);
    else if (t.startsWith("--")) {
      const eq = t.indexOf("=");
      const k = eq === -1 ? t.slice(2) : t.slice(2, eq);
      let v = eq === -1 ? undefined : t.slice(eq + 1);
      if (v === undefined && !BOOL.has(k)) v = argv[++i];
      a[k] = v === undefined ? true : v;
    } else a._.push(t);
  }
  return a;
}
const csv = (v) => (v && v !== true ? String(v).split(",").map((s) => s.trim()).filter(Boolean) : []);

// ---------- config ----------
function loadConfig() {
  const p = path.join(ROOT, "gable.config.json");
  return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, "utf8")) : { groups: {}, profiles: {}, alwaysInclude: [] };
}
function groupMap(cfg) {
  const m = {};
  for (const [g, names] of Object.entries(cfg.groups || {})) {
    if (!Array.isArray(names)) continue;
    for (const n of names) (m[n] ||= []).push(g);
  }
  return m;
}

// ---------- parsing ----------
function parseFrontmatter(src) {
  const m = src.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return null;
  const lines = m[1].split(/\r?\n/);
  const fm = {};
  for (let i = 0; i < lines.length; i++) {
    const km = lines[i].match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!km) continue;
    const k = km[1];
    let v = km[2].trim();
    if (/^[>|][-+]?$/.test(v)) {
      const folded = v.startsWith(">");
      const buf = [];
      while (i + 1 < lines.length && (/^\s+/.test(lines[i + 1]) || lines[i + 1] === "")) buf.push(lines[++i].trim());
      v = folded ? buf.join(" ").replace(/\s+/g, " ").trim() : buf.join("\n").trim();
    } else v = v.replace(/^(['"])([\s\S]*)\1$/, "$2");
    fm[k] = v;
  }
  return { fm, body: m[2] };
}
function walk(dir, base = dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full, base, out);
    else out.push({ rel: path.relative(base, full).split(path.sep).join("/"), full, size: fs.statSync(full).size });
  }
  return out;
}
function discover(root = SKILLS) {
  if (!fs.existsSync(root)) return [];
  return fs.readdirSync(root, { withFileTypes: true })
    .filter((e) => e.isDirectory() && !e.name.startsWith(".") && e.name !== "node_modules")
    .map((e) => {
      const full = path.join(root, e.name);
      const s = { dir: e.name, full, files: walk(full) };
      const sp = path.join(full, "SKILL.md");
      if (fs.existsSync(sp)) {
        const src = fs.readFileSync(sp, "utf8");
        const p = parseFrontmatter(src);
        Object.assign(s, { hasSkill: true, src, lines: src.split("\n").length, bytes: Buffer.byteLength(src) });
        if (p) Object.assign(s, { fm: p.fm, name: p.fm.name, desc: p.fm.description || "" });
      }
      return s;
    })
    .sort((a, b) => a.dir.localeCompare(b.dir));
}
const tokens = (s) => Math.ceil(((s.name || s.dir).length + (s.desc || "").length + 60) / 4);
const valid = (s) => s.hasSkill && s.fm && s.name === s.dir && NAME_RE.test(s.dir) && s.dir.length <= 64 && s.desc;

// ---------- doctor ----------
function diagnose(skills, cfg) {
  const f = [];
  const add = (level, skill, msg) => f.push({ level, skill, msg });
  const gm = groupMap(cfg);
  const unsupported = new Set(cfg.webUnsupportedExt || [".ts", ".tsx", ".jsx", ".php"]);
  const seen = new Map();
  for (const s of skills) {
    const id = s.dir;
    if (!NAME_RE.test(id) || id.length > 64) add("error", id, `folder name is not valid kebab-case (lowercase letters, digits, single hyphens, max 64). Fix: gable import --fix-names`);
    if (!s.hasSkill) { add("error", id, "no SKILL.md"); continue; }
    if (!s.fm) { add("error", id, "SKILL.md has no valid --- frontmatter block"); continue; }
    if (!s.name) add("error", id, "frontmatter is missing `name`");
    else {
      if (s.name !== id) add("error", id, `frontmatter name "${s.name}" does not match folder "${id}"`);
      if (seen.has(s.name)) add("error", id, `duplicate skill name, also used by ${seen.get(s.name)}`);
      else seen.set(s.name, id);
    }
    if (!s.desc) add("error", id, "frontmatter is missing `description`");
    else {
      if (s.desc.length > 1024) add("error", id, `description is ${s.desc.length} chars (max 1024)`);
      if (s.desc.length < 40) add("warn", id, "description is very short; the agent decides from it whether to load the skill");
      if (!/\b(use|when|if)\b/i.test(s.desc)) add("warn", id, "description does not say when to use the skill");
    }
    if (s.lines > 800) add("error", id, `SKILL.md is ${s.lines} lines (agents read at most ~800 lines at once)`);
    else if (s.lines > 500) add("warn", id, `SKILL.md is ${s.lines} lines (aim for under 500; move detail to references/)`);
    const hidden = s.files.filter((x) => x.rel.split("/").some((p) => p.startsWith(".")));
    if (hidden.length) add("warn", id, `hidden files will be copied or uploaded: ${hidden.slice(0, 3).map((x) => x.rel).join(", ")}`);
    const bad = s.files.filter((x) => unsupported.has(path.extname(x.rel).toLowerCase()));
    if (bad.length) add("warn", id, `Gemini web upload does not accept ${[...new Set(bad.map((x) => path.extname(x.rel)))].join(", ")} files: ${bad.slice(0, 3).map((x) => x.rel).join(", ")}`);
    const total = s.files.reduce((n, x) => n + x.size, 0);
    if (total > 100 * 1024 * 1024) add("error", id, "skill folder exceeds 100 MB (Gemini web limit)");
    if (s.src && /\bdraft\b/i.test(s.src.split("\n").slice(0, 12).join("\n"))) add("info", id, "marked as a draft near the top");
    if (!gm[id] && id !== "gable") add("warn", id, "not in any group in gable.config.json");
  }
  const wtu = path.join(SKILLS, "gable", "references", "when-to-use.md");
  if (fs.existsSync(wtu) && /DRAFT/.test(fs.readFileSync(wtu, "utf8").split("\n").slice(0, 6).join("\n"))) add("warn", "gable", "references/when-to-use.md is still marked DRAFT (written from folder names). Verify it, then delete the DRAFT line. See docs/FINALIZE-ROUTES.md");
  const names = new Set(skills.map((s) => s.dir));
  const missing = [...new Set(Object.values(cfg.groups || {}).filter(Array.isArray).flat())].filter((n) => !names.has(n));
  if (missing.length) add("info", "config", `${missing.length} skill${missing.length === 1 ? "" : "s"} named in gable.config.json groups ${missing.length === 1 ? "is" : "are"} not in skills/ yet (e.g. ${missing.slice(0, 4).join(", ")}). Run: gable import <your-skills-folder> --fix-names`);
  return f;
}
function cmdDoctor(a) {
  const cfg = loadConfig();
  const skills = discover();
  const f = diagnose(skills, cfg);
  const budget = (cfg.budget && cfg.budget.antigravityTokens) || 20000;
  const total = skills.filter(valid).reduce((n, s) => n + tokens(s), 0);
  if (a.json) { console.log(JSON.stringify({ skills: skills.length, findings: f, estimatedTokens: total, budget }, null, 2)); }
  else {
    const col = { error: C.r, warn: C.y, info: C.d };
    for (const x of f.sort((p, q) => String(p.skill).localeCompare(String(q.skill)))) console.log(`${col[x.level]}${x.level.padEnd(5)}${C.x} ${C.b}${x.skill}${C.x}: ${x.msg}`);
    const n = (l) => f.filter((x) => x.level === l).length;
    console.log(`\n${skills.length} skills | ${C.r}${n("error")} errors${C.x} | ${C.y}${n("warn")} warnings${C.x} | ${n("info")} notes`);
    console.log(`Estimated name+description cost if all are active: ~${total} tokens (Antigravity shares ${budget} tokens across all customizations: ${Math.round((total / budget) * 100)}% used).`);
    for (const [p, def] of Object.entries(cfg.profiles || {})) {
      const set = pick(skills, cfg, { profile: p }, true);
      console.log(`  profile ${p.padEnd(10)} ${String(set.length).padStart(3)} skills, ~${set.reduce((n, s) => n + tokens(s), 0)} tokens`);
    }
  }
  const errs = f.filter((x) => x.level === "error").length, warns = f.filter((x) => x.level === "warn").length;
  process.exitCode = errs || (a.strict && warns) ? 1 : 0;
}

// ---------- selection ----------
function applyShorthand(a, skills, cfg) {
  if (a.profile || a.group || a.only || !a._[0]) return;
  const arg = a._[0];
  const profiles = cfg.profiles || {};
  const groups = cfg.groups || {};
  const byName = new Set(skills.filter(valid).map((s) => s.dir));
  const list = csv(arg);
  if (arg === "all" || Object.hasOwn(profiles, arg)) a.profile = arg;
  else if (Object.hasOwn(groups, arg)) a.group = arg;
  else if (list.length > 0 && list.every((n) => byName.has(n))) a.only = arg;
  else {
    const pNames = [...new Set(["all", ...Object.keys(profiles)])].join(", ");
    const gNames = Object.keys(groups).join(", ");
    console.error(`${C.r}Unknown selector: ${arg}${C.x}\nValid profiles: ${pNames}\nValid groups:   ${gNames}\nOr pass a comma-separated list of valid skill names.`);
    process.exit(1);
  }
}
function pick(skills, cfg, a, quiet = false) {
  const byName = new Map(skills.filter(valid).map((s) => [s.dir, s]));
  let names = new Set();
  const unknown = [];
  const addAll = (list) => list.forEach((n) => (byName.has(n) ? names.add(n) : unknown.push(n)));
  if (a.only) addAll(csv(a.only));
  else if (a.group || a.profile) {
    for (const g of csv(a.group)) {
      const list = (cfg.groups || {})[g];
      if (!Array.isArray(list)) unknown.push(`group:${g}`);
      else list.filter((n) => byName.has(n)).forEach((n) => names.add(n));
    }
    for (const p of csv(a.profile)) {
      const def = (cfg.profiles || {})[p];
      if (p === "all" || (def && def.all)) { byName.forEach((_, n) => names.add(n)); continue; }
      if (!def) { unknown.push(`profile:${p}`); continue; }
      for (const g of def.groups || []) ((cfg.groups || {})[g] || []).filter((n) => byName.has(n)).forEach((n) => names.add(n));
      (def.include || []).filter((n) => byName.has(n)).forEach((n) => names.add(n));
    }
  } else byName.forEach((_, n) => names.add(n));
  (cfg.alwaysInclude || []).filter((n) => byName.has(n)).forEach((n) => names.add(n));
  csv(a.skip).forEach((n) => names.delete(n));
  if (unknown.length && !quiet) { console.error(`${C.r}Unknown: ${unknown.join(", ")}${C.x}`); process.exit(1); }
  return [...names].sort().map((n) => byName.get(n));
}

// ---------- index ----------
function catalogMarkdown(skills, cfg) {
  const gm = groupMap(cfg);
  const by = {};
  for (const s of skills.filter(valid)) for (const g of gm[s.dir] || ["ungrouped"]) (by[g] ||= []).push(s);
  const esc = (t) => t.replace(/\|/g, "\\|").replace(/\s+/g, " ");
  const cut = (t) => (t.length > 240 ? t.slice(0, 237) + "..." : t);
  let out = `<!-- Generated by \`gable index\`. Do not edit by hand. -->\n# Skill catalog (${skills.filter(valid).length} skills)\n\nDescriptions are copied from each skill's own frontmatter. Call a skill with \`/<name>\` or by naming it.\n`;
  for (const g of Object.keys(by).sort((a, b) => (a === "ungrouped") - (b === "ungrouped") || a.localeCompare(b))) {
    out += `\n## ${g}\n\n| Skill | Description |\n|---|---|\n`;
    for (const s of by[g]) out += `| \`${s.dir}\` | ${esc(cut(s.desc))} |\n`;
  }
  return out;
}
function cmdIndex() {
  const cfg = loadConfig();
  const skills = discover();
  const md = catalogMarkdown(skills, cfg);
  const outs = [path.join(SKILLS, "gable", "references", "catalog.md"), path.join(SKILLS, "antigravity-prompt-writer", "references", "catalog.md")];
  for (const p of outs) {
    if (!fs.existsSync(path.dirname(path.dirname(p)))) continue;
    fs.mkdirSync(path.dirname(p), { recursive: true });
    fs.writeFileSync(p, md);
    console.log(`${C.g}wrote${C.x} ${path.relative(ROOT, p)}`);
  }
}

// ---------- list ----------
function cmdList(a) {
  const cfg = loadConfig();
  const skills = discover();
  applyShorthand(a, skills, cfg);
  const gm = groupMap(cfg);
  const set = a.group || a.profile || a.only ? pick(skills, cfg, a) : skills;
  for (const s of set) {
    const ok = valid(s) ? "" : ` ${C.r}[invalid]${C.x}`;
    console.log(`${C.b}${s.dir}${C.x}${ok} ${C.d}[${(gm[s.dir] || ["ungrouped"]).join(",")}]${C.x}\n   ${(s.desc || "").slice(0, 150)}`);
  }
  console.log(`\n${set.length} skills`);
}

// ---------- install / uninstall ----------
const TARGETS = {
  antigravity: { workspace: () => path.join(process.cwd(), ".agents", "skills"), global: () => path.join(os.homedir(), ".gemini", "config", "skills") },
  "gemini-cli": { workspace: () => path.join(process.cwd(), ".gemini", "skills"), global: () => path.join(os.homedir(), ".gemini", "skills") },
  claude: { workspace: () => path.join(process.cwd(), ".claude", "skills"), global: () => path.join(os.homedir(), ".claude", "skills") },
};
function targetDir(a) {
  if (a.dir && a.dir !== true) return path.resolve(a.dir);
  const t = TARGETS[a.target || "antigravity"];
  if (!t) { console.error(`${C.r}Unknown --target. Use: ${Object.keys(TARGETS).join(", ")} (or --dir <path>)${C.x}`); process.exit(1); }
  const scope = a.scope || "workspace";
  if (!t[scope]) { console.error(`${C.r}--scope must be workspace or global${C.x}`); process.exit(1); }
  return t[scope]();
}
const readManifest = (dir) => { try { return JSON.parse(fs.readFileSync(path.join(dir, MANIFEST), "utf8")); } catch { return { gable: pkg.version, skills: {} }; } };
const copyFilter = (src) => { const b = path.basename(src); return !b.startsWith(".") && b !== "node_modules"; };
async function cmdInstall(a) {
  const cfg = loadConfig();
  const all = discover();
  applyShorthand(a, all, cfg);
  if (!a.profile && !a.group && !a.only) {
    const dp = cfg.defaultProfile || "all";
    a.profile = dp;
    console.log(`No profile given; installing '${dp}' skills.`);
  }
  const set = pick(all, cfg, a);
  const dir = targetDir(a);
  const man = readManifest(dir);
  const dry = !!a["dry-run"];
  const limit = cfg.confirmAbove ?? 25;
  if (!dry && !a.yes && set.length > limit) {
    if (!process.stdout.isTTY) {
      console.error(`${C.r}Refusing to install ${set.length} skills (above confirmAbove=${limit}) without an interactive terminal. Re-run with --yes or choose a smaller profile.${C.x}`);
      process.exit(1);
    }
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    const ans = (await rl.question(`About to install ${set.length} skills into ${dir}. Continue? [y/N] `)).trim();
    rl.close();
    if (!/^y(es)?$/i.test(ans)) { console.log("Cancelled."); process.exit(1); }
  }
  console.log(`${C.b}Installing ${set.length} skills -> ${dir}${C.x}${dry ? " (dry run)" : ""}`);
  if (!dry) fs.mkdirSync(dir, { recursive: true });
  let done = 0, skipped = 0;
  for (const s of set) {
    const dest = path.join(dir, s.dir);
    const mine = !!man.skills[s.dir];
    if (fs.existsSync(dest) || isLink(dest)) {
      if (!mine && !a.force) { console.log(`${C.y}skip${C.x} ${s.dir} (exists and was not installed by Gable; use --force to replace)`); skipped++; continue; }
      if (!dry) fs.rmSync(dest, { recursive: true, force: true });
    }
    if (!dry) {
      if (a.link) { try { fs.symlinkSync(s.full, dest, "dir"); } catch { fs.cpSync(s.full, dest, { recursive: true, filter: copyFilter }); } }
      else fs.cpSync(s.full, dest, { recursive: true, filter: copyFilter });
      man.skills[s.dir] = { at: new Date().toISOString(), mode: a.link ? "link" : "copy" };
    }
    console.log(`${C.g}ok${C.x}   ${s.dir}`);
    done++;
  }
  if (!dry) fs.writeFileSync(path.join(dir, MANIFEST), JSON.stringify({ ...man, gable: pkg.version }, null, 2));
  const tk = set.reduce((n, s) => n + tokens(s), 0);
  console.log(`\n${done} ${dry ? "would be installed" : "installed"}, ${skipped} skipped. Estimated name+description cost: ~${tk} tokens.`);
  if (!dry) {
    console.log(`Installed ${done} skills into ${dir}.`);
    console.log(`Start a new Antigravity conversation, then try /gable`);
  }
}
const isLink = (p) => { try { return fs.lstatSync(p).isSymbolicLink(); } catch { return false; } };
function cmdUninstall(a) {
  const dir = targetDir(a);
  const man = readManifest(dir);
  const cfg = loadConfig();
  const skills = discover();
  applyShorthand(a, skills, cfg);
  const want = a.only || a.group || a.profile ? new Set(pick(skills, cfg, a).map((s) => s.dir)) : null;
  let n = 0;
  for (const name of Object.keys(man.skills)) {
    if (want && !want.has(name)) continue;
    if (!a["dry-run"]) { fs.rmSync(path.join(dir, name), { recursive: true, force: true }); delete man.skills[name]; }
    console.log(`${C.g}removed${C.x} ${name}`);
    n++;
  }
  if (!a["dry-run"] && fs.existsSync(dir)) fs.writeFileSync(path.join(dir, MANIFEST), JSON.stringify(man, null, 2));
  console.log(`${n} removed from ${dir} (only skills Gable installed are touched).`);
}

// ---------- import ----------
const sanitize = (n) => n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 64).replace(/-+$/g, "");
function cmdImport(a) {
  const src = a._[0] && path.resolve(a._[0]);
  if (!src || !fs.existsSync(src)) { console.error("Usage: gable import <folder-with-skill-folders> [--fix-names] [--dry-run] [--force]"); process.exit(1); }
  const found = discover(src);
  let n = 0;
  for (const s of found) {
    if (!s.hasSkill) { console.log(`${C.d}skip${C.x} ${s.dir} (no SKILL.md)`); continue; }
    const ok = NAME_RE.test(s.dir) && s.dir.length <= 64;
    if (!ok && !a["fix-names"]) { console.log(`${C.y}skip${C.x} "${s.dir}" has an invalid folder name; re-run with --fix-names to import it as "${sanitize(s.dir)}"`); continue; }
    const name = ok ? s.dir : sanitize(s.dir);
    const dest = path.join(SKILLS, name);
    if (fs.existsSync(dest) && !a.force) { console.log(`${C.y}skip${C.x} ${name} (already in skills/; use --force to replace)`); continue; }
    console.log(`${C.g}${a["dry-run"] ? "would import" : "import"}${C.x} ${s.dir}${name !== s.dir ? ` -> ${name}` : ""}`);
    if (!a["dry-run"]) {
      fs.rmSync(dest, { recursive: true, force: true });
      fs.cpSync(s.full, dest, { recursive: true, filter: copyFilter });
      if (a["fix-names"] && s.name !== name) {
        const sp = path.join(dest, "SKILL.md");
        const text = fs.readFileSync(sp, "utf8");
        if (s.fm) fs.writeFileSync(sp, text.replace(/^(---\r?\n[\s\S]*?)^name:.*$/m, `$1name: ${name}`));
        console.log(`     rewrote frontmatter name to "${name}"`);
      }
    }
    n++;
  }
  console.log(`\n${n} ${a["dry-run"] ? "would be imported" : "imported"} into skills/.${a["dry-run"] ? "" : " Next: gable doctor, then add the new skills to groups in gable.config.json and run gable index."}`);
}

// ---------- pack (zip per skill, for Gemini web upload) ----------
const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc32(buf) { let c = 0xffffffff; for (let i = 0; i < buf.length; i++) c = CRC[(c ^ buf[i]) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }
function zip(entries) {
  const date = ((2026 - 1980) << 9) | (1 << 5) | 1;
  const parts = [], central = [];
  let offset = 0;
  for (const { name, data } of entries) {
    const nb = Buffer.from(name, "utf8"), crc = crc32(data);
    const lh = Buffer.alloc(30);
    lh.writeUInt32LE(0x04034b50, 0); lh.writeUInt16LE(20, 4); lh.writeUInt16LE(0x0800, 6); lh.writeUInt16LE(0, 8);
    lh.writeUInt16LE(0, 10); lh.writeUInt16LE(date, 12); lh.writeUInt32LE(crc, 14); lh.writeUInt32LE(data.length, 18); lh.writeUInt32LE(data.length, 22);
    lh.writeUInt16LE(nb.length, 26); lh.writeUInt16LE(0, 28);
    parts.push(lh, nb, data);
    const ch = Buffer.alloc(46);
    ch.writeUInt32LE(0x02014b50, 0); ch.writeUInt16LE(20, 4); ch.writeUInt16LE(20, 6); ch.writeUInt16LE(0x0800, 8); ch.writeUInt16LE(0, 10);
    ch.writeUInt16LE(0, 12); ch.writeUInt16LE(date, 14); ch.writeUInt32LE(crc, 16); ch.writeUInt32LE(data.length, 20); ch.writeUInt32LE(data.length, 24);
    ch.writeUInt16LE(nb.length, 28); ch.writeUInt32LE(offset, 42);
    central.push(ch, nb);
    offset += 30 + nb.length + data.length;
  }
  const cd = Buffer.concat(central);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(entries.length, 8); end.writeUInt16LE(entries.length, 10); end.writeUInt32LE(cd.length, 12); end.writeUInt32LE(offset, 16);
  return Buffer.concat([...parts, cd, end]);
}
function cmdPack(a) {
  const cfg = loadConfig();
  const skills = discover();
  applyShorthand(a, skills, cfg);
  const set = pick(skills, cfg, a);
  const out = path.resolve(a.out && a.out !== true ? a.out : path.join(ROOT, "dist"));
  fs.mkdirSync(out, { recursive: true });
  for (const s of set) {
    const entries = s.files.filter((x) => copyFilter(x.full) && !x.rel.split("/").some((p) => p.startsWith("."))).map((x) => ({ name: x.rel, data: fs.readFileSync(x.full) }));
    fs.writeFileSync(path.join(out, `${s.dir}.zip`), zip(entries));
    console.log(`${C.g}zip${C.x} ${s.dir}.zip (${entries.length} files)`);
  }
  console.log(`\n${set.length} zips in ${out}. Upload each one in Gemini: Customize > Skills > Create > Upload.`);
}

// ---------- misc ----------
function cmdPaths() {
  for (const [t, d] of Object.entries(TARGETS)) console.log(`${t.padEnd(11)} workspace: ${d.workspace()}\n${"".padEnd(11)} global:    ${d.global()}`);
}
function help() {
  console.log(`${C.b}gable-skills${C.x} ${pkg.version}  skill bundle manager

Usage: npx gable-skills [command] [profile|group|a,b] [options]
       (with no command, defaults to: install all into ./.agents/skills)
       (or install globally with: npm i -g gable-skills && gable)

  list        [profile|group|a,b] [--group g] [--profile p] [--only a,b]   show skills
  doctor      [--strict] [--json]                                          validate every skill, estimate token cost
  index                                                                    regenerate references/catalog.md from the skills' own frontmatter
  import      <folder> [--fix-names] [--dry-run]                           copy skill folders into skills/ (fixes invalid folder names)
  install     [profile|group|a,b] [-t antigravity|gemini-cli|claude] [-g] [--scope workspace|global] [--dir <path>]
              [--profile p] [--group g,..] [--only a,b] [--skip a,b] [--link] [--force] [--yes] [-n|--dry-run]
  uninstall   (same targeting options; removes only what Gable installed)
  pack        [profile|group|a,b] [--out dist] [--only a,b]                zip each skill for Gemini web upload
  paths                                                                    show where each target looks for skills
  version

Short flags: -g (--scope global), -n (--dry-run), -t <target> (--target <target>)

Examples
  npx gable-skills
  npx gable-skills install ui -g
  npx gable-skills install gable,ui-anti-slop -n
  npx gable-skills install all --yes
  npx gable-skills doctor`);
}

const argv = process.argv.slice(2);
const hasCmd = argv.length > 0 && !argv[0].startsWith("-");
const cmd = hasCmd ? argv[0] : undefined;
const rest = hasCmd ? argv.slice(1) : argv;
const args = parseArgs(rest);
if (cmd === "help" || args.help) help();
else if (cmd === "version" || args.version) console.log(pkg.version);
else if (!cmd || cmd === "install") await cmdInstall(args);
else if (cmd === "list") cmdList(args);
else if (cmd === "doctor") cmdDoctor(args);
else if (cmd === "index") cmdIndex();
else if (cmd === "import") cmdImport(args);
else if (cmd === "uninstall") cmdUninstall(args);
else if (cmd === "pack") cmdPack(args);
else if (cmd === "paths") cmdPaths();
else { console.error(`Unknown command: ${cmd}\n`); help(); process.exitCode = 1; }

#!/usr/bin/env node
// 每周归类任务：把 data/cases.json 里还没进 data/case-taxonomy.json 的案例标到现有模板下。
// 由本机 LaunchAgent 每周一跑一次（scripts/run-weekly-taxonomy.sh 负责把专用 clone 重置到 origin/main）。
//
//   node scripts/weekly-taxonomy.mjs                 只出报告，不提交不推送（默认）
//   node scripts/weekly-taxonomy.mjs --push          闸门全过才 commit + push origin main
//   node scripts/weekly-taxonomy.mjs --limit 20      只标前 20 条（试跑用）
//
// 推送另有一道总开关：~/.awesome-seedance-weekly/auto-push-on 这个文件存在才会真的推；
// 删掉它就回到只出报告。推送范围写死在 PUSH_PATHS，工作区里出现范围外的改动一律拒推。
// 报告落在 ~/Downloads/awesome-seedance-weekly/<日期>.md，成功失败都写。
// 标注用无头 claude（claude -p --model sonnet），走本机订阅，不需要 API key。
// 验收：第二个模型（默认 opus）独立复核标注员写入的每一条，不同意的拿掉；不同意率超 15% 整批不推。
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { spawn, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";
import os from "node:os";
import { loadLibrary, buildTemplateIndex } from "./lib/library.mjs";
import { applyReview, buildLabelAliases, buildLabelPrompt, buildReviewPrompt, chunk, decide, digestCase, evaluateBacklogGate, evaluateGates, interpretModelOutput, parseLabelResponse, partitionByBaseline, renderReport, reviewGate, validateLabels, validateReviews } from "./lib/weekly-taxonomy.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const WANT_PUSH = args.includes("--push");
const limitEq = args.find((a) => a.startsWith("--limit="));
const HAS_LIMIT = args.includes("--limit") || Boolean(limitEq);
const LIMIT = limitEq ? Number(limitEq.slice("--limit=".length)) : (args.includes("--limit") ? Number(args[args.indexOf("--limit") + 1]) : Infinity);
if (HAS_LIMIT && (!Number.isInteger(LIMIT) || LIMIT < 1)) {
  console.error("--limit 需要正整数参数");
  process.exit(1);
}
const STATE_DIR = path.join(os.homedir(), ".awesome-seedance-weekly");
const REPORT_DIR = path.join(os.homedir(), "Downloads", "awesome-seedance-weekly");
const PUSH_SWITCH = path.join(STATE_DIR, "auto-push-on");
const PUSH_PATHS = ["data/case-taxonomy.json", "data/stats.json", "README.md", "README_zh.md", "README_ja.md", "docs", "agents/skills", "assets/hero.svg"];
const MODEL = process.env.WEEKLY_TAXONOMY_MODEL || "sonnet";
const REVIEW_MODEL = process.env.WEEKLY_REVIEW_MODEL || "opus";
const SKIP_REVIEW = args.includes("--no-review");
const CONCURRENCY = 3;
const date = new Date(Date.now() + 8 * 3600 * 1000).toISOString().slice(0, 10);
const notes = [];
let fatalModelError = null;

function sh(cmd, argv, opts = {}) {
  const r = spawnSync(cmd, argv, { cwd: ROOT, encoding: "utf8", maxBuffer: 64 * 1024 * 1024, ...opts });
  return { code: r.status, out: (r.stdout || "") + (r.stderr || "") };
}

/** 从 git 历史中读取上次修改 data/case-taxonomy.json 时的案例集合与模板集合（纯只读、无状态文件）。 */
function loadLastTaxonomyBaseline(currentTemplateIds) {
  const rShallow = spawnSync("git", ["rev-parse", "--is-shallow-repository"], { cwd: ROOT, encoding: "utf8" });
  if (rShallow.status !== 0 || (rShallow.stdout || "").trim() === "true") return null;
  const rLog = spawnSync("git", ["log", "-1", "--format=%H %ct", "--", "data/case-taxonomy.json"], { cwd: ROOT, encoding: "utf8" });
  if (rLog.status !== 0) return null;
  const parts = (rLog.stdout || "").trim().split(/\s+/);
  const sha = parts[0];
  const tsSec = Number(parts[1]);
  if (!sha || !Number.isFinite(tsSec)) return null;
  const rCases = spawnSync("git", ["show", `${sha}:data/cases.json`], { cwd: ROOT, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  if (rCases.status !== 0) return null;
  let prevSlugs;
  try {
    const parsed = JSON.parse(rCases.stdout || "");
    if (!Array.isArray(parsed?.cases)) return null;
    prevSlugs = new Set(parsed.cases.map((c) => c.slug));
  } catch {
    return null;
  }
  let templatesChanged = false;
  const rLib = spawnSync("git", ["show", `${sha}:data/style-library.json`], { cwd: ROOT, encoding: "utf8", maxBuffer: 16 * 1024 * 1024 });
  if (rLib.status !== 0) return null;
  const rHasLocal = spawnSync("git", ["cat-file", "-e", `${sha}:data/templates-local.json`], { cwd: ROOT, encoding: "utf8" });
  let prevLocal = { templates: [] };
  if (rHasLocal.status === 0) {
    const rLocal = spawnSync("git", ["show", `${sha}:data/templates-local.json`], { cwd: ROOT, encoding: "utf8", maxBuffer: 16 * 1024 * 1024 });
    if (rLocal.status !== 0) return null;
    try {
      prevLocal = JSON.parse(rLocal.stdout || "");
    } catch {
      return null;
    }
  }
  try {
    const prevLib = JSON.parse(rLib.stdout || "");
    const prevIdSet = new Set([
      ...(prevLib?.templates || []).map((t) => String(t.id || "")),
      ...(prevLocal?.templates || []).map((t) => String(t.id || "")),
    ]);
    const prevIds = [...prevIdSet].sort().join(",");
    const curIds = [...currentTemplateIds].sort().join(",");
    templatesChanged = prevIds !== curIds;
  } catch {
    return null;
  }
  // 独立统计距离上次「实际重问旧案」的天数，避免每周新案提交重置 28 天计时
  const rReask = spawnSync("git", ["log", "-1", "--grep=[reask-carryover]", "--fixed-strings", "--format=%ct", "--", "data/case-taxonomy.json"], { cwd: ROOT, encoding: "utf8" });
  let reaskTsSec = Number((rReask.stdout || "").trim());
  if (rReask.status !== 0 || !Number.isFinite(reaskTsSec) || reaskTsSec <= 0) {
    const rFirst = spawnSync("git", ["log", "--reverse", "--format=%ct", "--", "data/case-taxonomy.json"], { cwd: ROOT, encoding: "utf8" });
    const firstLine = (rFirst.stdout || "").trim().split("\n")[0];
    reaskTsSec = Number(firstLine) || tsSec;
  }
  const daysSinceBaseline = Math.floor((Date.now() - reaskTsSec * 1000) / 86400_000);
  return { sha: sha.slice(0, 7), prevSlugs, templatesChanged, daysSinceBaseline };
}

function callModel(prompt, model = MODEL) {
  return new Promise((resolve) => {
    // 在空目录里跑，避免把仓库上下文和项目级 hook 带进标注会话
    const cwd = path.join(os.tmpdir(), "awesome-seedance-weekly-label");
    mkdirSync(cwd, { recursive: true });
    // --setting-sources=project：不加载用户级 CLAUDE.md（里面的进度条等铁律会让回复在 JSON 后追加文字）；--bare 会连登录态一起丢，不能用
    const child = spawn("claude", ["-p", "--model", model, "--output-format", "json", "--setting-sources=project"], { cwd, stdio: ["pipe", "pipe", "pipe"] });
    let out = "";
    const timer = setTimeout(() => child.kill("SIGKILL"), 10 * 60 * 1000);
    child.stdout.on("data", (d) => (out += d));
    child.on("close", () => { clearTimeout(timer); resolve(interpretModelOutput(out)); });
    child.on("error", (err) => { clearTimeout(timer); resolve({ text: null, error: `启动 claude 失败：${err.message}`, fatal: true }); });
    child.stdin.end(prompt);
  });
}

async function labelShard(shard, templates, knownIds) {
  const slugs = shard.map((c) => c.slug);
  let rows = [];
  let pending = shard;
  // 缺的条目重试一次；仍缺就算覆盖率闸门不过
  for (let attempt = 1; attempt <= 2 && pending.length; attempt++) {
    const res = await callModel(buildLabelPrompt(templates, pending));
    if (res.error) {
      notes.push(`一片 ${pending.length} 条第 ${attempt} 次：${res.error}`);
      if (res.fatal) { fatalModelError ||= res.error; break; }
      continue;
    }
    const parsed = parseLabelResponse(res.text);
    if (!parsed) { notes.push(`一片 ${pending.length} 条第 ${attempt} 次调用没拿到可解析的 JSON：${String(res.text).slice(0, 120)}`); continue; }
    const v = validateLabels(parsed, pending.map((c) => c.slug), knownIds, aliases);
    if (v.rejected.length) notes.push(`丢弃 ${v.rejected.length} 条不合规标签：${v.rejected.slice(0, 3).map((x) => `${x.slug}(${x.reason})`).join("；")}`);
    rows = rows.concat(v.rows);
    pending = pending.filter((c) => v.missing.includes(c.slug));
  }
  return { rows, missing: slugs.filter((s) => !rows.some((r) => r.slug === s)) };
}

async function pool(items, worker, n) {
  const results = new Array(items.length);
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(n, items.length) }, async () => {
    while (next < items.length) { const i = next++; results[i] = await worker(items[i], i); }
  }));
  return results;
}

function finish(report) {
  mkdirSync(REPORT_DIR, { recursive: true });
  const file = path.join(REPORT_DIR, `${date}.md`);
  writeFileSync(file, renderReport({ ...report, date, notes }), "utf8");
  console.log(`REPORT ${file}`);
  const title = report.pushed ? "已推送" : "未推送，见报告";
  spawnSync("osascript", ["-e", `display notification "写入 ${Object.keys(report.assign).length} 条，留到下轮 ${report.deferred.length} 条。${title}" with title "awesome-seedance 每周归类"`]);
  return file;
}

// ---------------------------------------------------------------------------
const { cases } = JSON.parse(readFileSync(path.join(ROOT, "data/cases.json"), "utf8"));
const taxFile = path.join(ROOT, "data/case-taxonomy.json");
const tax = JSON.parse(readFileSync(taxFile, "utf8"));
const { library } = loadLibrary(ROOT);
const knownIds = new Set(library.templates.map((t) => t.id));
const aliases = buildLabelAliases(library.templates);
const before = buildTemplateIndex(library.templates, tax, cases);
const beforeCounts = Object.fromEntries([...before.byTemplate].map(([id, list]) => [id, list.length]));
const unassignedAll = cases.filter((c) => !(c.slug in tax.assignments)).sort((a, b) => (b.heatScore || 0) - (a.heatScore || 0));
const baseline = loadLastTaxonomyBaseline(knownIds);
const { newCases, dueCarryover, skippedCarryover, reaskCarryover, baselineActive } = partitionByBaseline(unassignedAll, baseline);
if (baselineActive) {
  notes.push(`基线对照上次归类提交 ${baseline.sha}（距今 ${baseline.daysSinceBaseline} 天，模板${baseline.templatesChanged ? "有变化" : "未变"}）：新案 ${newCases.length} 条，历史留置 ${dueCarryover.length + skippedCarryover.length} 条${reaskCarryover ? "（本轮重问）" : "（本轮跳过）"}。`);
}
const todoAll = [...newCases, ...dueCarryover];
const todo = todoAll.slice(0, LIMIT);
const newSlugs = baselineActive ? new Set(newCases.map((c) => c.slug)) : null;
const carryoverSlugs = baselineActive ? new Set(dueCarryover.map((c) => c.slug)) : null;
const todoNewCount = baselineActive ? todo.filter((c) => newSlugs.has(c.slug)).length : todo.length;
const todoDueCount = todo.length - todoNewCount;
if (todoAll.length > todo.length) notes.push(`--limit ${LIMIT}：本次只标 ${todo.length}/${todoAll.length} 条`);

const empty = { todoCount: todo.length, assign: {}, deferred: [], candidates: {}, added: {}, beforeCounts, totalCases: cases.length, filedAfter: cases.length - before.unassigned.length, gates: [], checks: [], pushed: false, pushEnabled: false };
if (!todo.length) {
  const backlogGate = evaluateBacklogGate(unassignedAll.length, cases.length);
  const baselineSummary = baselineActive
    ? { newCount: 0, dueCount: 0, skippedCount: skippedCarryover.length, remainingUnassigned: unassignedAll.length }
    : null;
  notes.push(backlogGate.pass ? "没有新的或到期的未归类案例，本次无事可做。" : "没有新的或到期的未归类案例，但全库未归类留置占比已超上限，需人工拍板新模板。");
  finish({ ...empty, gates: [backlogGate], baselineSummary });
  process.exit(backlogGate.pass ? 0 : 2);
}

console.log(`labelling ${todo.length} cases in ${Math.ceil(todo.length / 40)} shard(s) with claude -p --model ${MODEL}`);
const shards = chunk(todo.map(digestCase));
const labelled = await pool(shards, (s) => labelShard(s, library.templates, knownIds), CONCURRENCY);
const rows = labelled.flatMap((x) => x.rows);
const missing = labelled.flatMap((x) => x.missing);
if (fatalModelError) notes.unshift(`模型不可用，本次没有任何标注写入。原因：${fatalModelError}。登录过期时在终端跑 claude auth login 重新登录后手动重跑。`);
const decided = decide(rows, knownIds, { carryoverSlugs });
let { assign, deferred } = decided;
const { candidates } = decided;

// 验收：把标注员准备写入的每一条交给第二个模型独立复核
let review = null;
const toReview = Object.entries(assign).filter(([, v]) => v).map(([slug, proposed]) => ({ ...digestCase(todo.find((c) => c.slug === slug)), proposed }));
if (!SKIP_REVIEW && toReview.length && !fatalModelError) {
  console.log(`reviewing ${toReview.length} labels in ${Math.ceil(toReview.length / 40)} shard(s) with claude -p --model ${REVIEW_MODEL}`);
  const reviewShards = chunk(toReview);
  const reviewed = await pool(reviewShards, async (shard) => {
    const res = await callModel(buildReviewPrompt(library.templates, shard), REVIEW_MODEL);
    if (res.error) { notes.push(`验收一片 ${shard.length} 条：${res.error}`); return { reviews: [], missing: shard.map((c) => c.slug) }; }
    const parsed = parseLabelResponse(res.text);
    if (!parsed) { notes.push(`验收一片 ${shard.length} 条没拿到可解析的 JSON`); return { reviews: [], missing: shard.map((c) => c.slug) }; }
    return validateReviews(parsed, shard, knownIds, aliases);
  }, CONCURRENCY);
  const reviews = reviewed.flatMap((x) => x.reviews);
  const reviewMissing = reviewed.flatMap((x) => x.missing);
  const applied = applyReview(assign, reviews, reviewMissing);
  assign = applied.assign;
  deferred = deferred.concat(applied.deferred);
  review = { model: REVIEW_MODEL, reviewed: reviews.length, disagreed: applied.disagreed, missing: reviewMissing };
} else if (SKIP_REVIEW) notes.push("传了 --no-review，跳过验收。");

const remainingUnassigned = unassignedAll.length - Object.keys(assign).length;
const { gates, added } = evaluateGates({ todoCount: todo.length, rows, missing, assign, beforeCounts, newSlugs, remainingUnassigned, totalCases: cases.length });
if (review) gates.push(reviewGate(review.reviewed, review.disagreed, review.missing));
const baselineSummary = baselineActive
  ? { newCount: todoNewCount, dueCount: todoDueCount, skippedCount: skippedCarryover.length, remainingUnassigned }
  : null;

// 写入归类并重新生成，然后跑仓库自己的检查
Object.assign(tax.assignments, assign);
tax.assignments = Object.fromEntries(Object.keys(tax.assignments).sort().map((k) => [k, tax.assignments[k]]));
writeFileSync(taxFile, JSON.stringify(tax, null, 2) + "\n", "utf8");
const checks = [];
const t = sh("npm", ["test"]);
checks.push({ name: "npm test", pass: t.code === 0, detail: (t.out.match(/ℹ pass \d+|ℹ fail \d+/g) || []).join(" ") || `exit ${t.code}` });
const g1 = sh("npm", ["run", "generate"]);
const d1 = sh("git", ["status", "--porcelain"]).out;
const g2 = sh("npm", ["run", "generate"]);
const d2 = sh("git", ["status", "--porcelain"]).out;
checks.push({ name: "npm run generate 连跑两次结果一致", pass: g1.code === 0 && g2.code === 0 && d1 === d2, detail: g1.code || g2.code ? `exit ${g1.code}/${g2.code}` : "一致" });
const l = sh("npm", ["run", "-s", "check:links"]);
checks.push({ name: "站内链接校验", pass: l.code === 0, detail: l.out.split("\n")[0] });
const dirty = d2.split("\n").filter(Boolean).map((x) => x.slice(3));
const outside = dirty.filter((f) => !PUSH_PATHS.some((p) => f === p || f.startsWith(p + "/")));
checks.push({ name: "改动只落在允许推送的路径内", pass: outside.length === 0, detail: outside.length ? outside.slice(0, 5).join("，") : `${dirty.length} 个文件` });

const after = buildTemplateIndex(library.templates, tax, cases);
const report = { ...empty, assign, deferred, candidates, added, gates, checks, review, baselineSummary, filedAfter: cases.length - after.unassigned.length };
const allPass = gates.every((g) => g.pass) && checks.every((c) => c.pass);
const pushEnabled = WANT_PUSH && !HAS_LIMIT && existsSync(PUSH_SWITCH);
report.pushEnabled = pushEnabled;
if (WANT_PUSH && HAS_LIMIT) notes.push("传了 --limit 试跑参数，禁止自动推送，本次只出报告。");
else if (WANT_PUSH && !existsSync(PUSH_SWITCH)) notes.push(`传了 --push 但总开关 ${PUSH_SWITCH} 不存在，本次只出报告。`);

if (allPass && pushEnabled && Object.keys(assign).length) {
  sh("git", ["add", "--", ...PUSH_PATHS]);
  const tag = reaskCarryover ? " [reask-carryover]" : "";
  const msg = `chore(taxonomy): 每周归类 ${date}，新增 ${Object.keys(assign).length} 条${tag}\n\n由 scripts/weekly-taxonomy.mjs 自动生成。闸门与明细见本机报告。`;
  const c = sh("git", ["-c", "user.name=LearnPrompt", "-c", "user.email=learnprompt2023@gmail.com", "commit", "-q", "-m", msg]);
  const p = c.code === 0 ? sh("git", ["push", "-q", "origin", "HEAD:main"]) : { code: 1, out: c.out };
  if (p.code === 0) {
    report.pushed = true;
    report.commit = sh("git", ["rev-parse", "--short", "HEAD"]).out.trim();
  } else notes.push(`提交或推送失败：${p.out.trim().slice(0, 300)}`);
}
finish(report);
process.exit(allPass ? 0 : 2);

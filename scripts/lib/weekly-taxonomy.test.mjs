import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { applyReview, buildLabelAliases, buildLabelPrompt, buildReviewPrompt, chunk, decide, digestCase, evaluateBacklogGate, evaluateGates, interpretModelOutput, parseLabelResponse, partitionByBaseline, renderReport, reviewGate, validateLabels, validateReviews, SPIKE_MIN_ADDED } from "./weekly-taxonomy.mjs";

const known = new Set(["handheld-ugc-vlog", "food-asmr"]);

test("parseLabelResponse tolerates prose and code fences around the JSON array", () => {
  const body = '[{"slug":"a","label":"food-asmr","confidence":"high","why":"吃播"}]';
  assert.equal(parseLabelResponse(body).length, 1);
  assert.equal(parseLabelResponse("好的，结果如下：\n```json\n" + body + "\n```\n完成。")[0].slug, "a");
  // 无头 claude 受用户级 CLAUDE.md 影响，会在数组后追加带括号的进度条文字
  const trailer = body + "\n\n🔴 原始需求已全部达成，以下仅供存档：10 条标注已输出（character-reference-lock 用于 #6/#9，[存档] 无后续）。";
  assert.equal(parseLabelResponse(trailer).length, 1);
  assert.equal(parseLabelResponse("前言 [不是数组] 然后 " + body)[0].slug, "a", "skips a bracketed phrase before the real array");
  assert.equal(parseLabelResponse('[{"slug":"x","why":"含 ] 和 \\" 的字符串"}]')[0].slug, "x", "brackets inside strings do not end the array");
  assert.equal(parseLabelResponse("没有数组"), null);
  assert.equal(parseLabelResponse("[not json]"), null);
  assert.equal(parseLabelResponse(null), null);
});

test("validateLabels only accepts slugs from the shard and labels that are known ids, new:<kebab> or unclear", () => {
  const raw = [
    { slug: "a", label: "food-asmr", confidence: "high", why: "x" },
    { slug: "b", label: "new:night-market", confidence: "med" },
    { slug: "c", label: "unclear", confidence: "bogus" },
    { slug: "d", label: "Food ASMR", confidence: "high" },
    { slug: "zzz", label: "food-asmr", confidence: "high" },
    { slug: "a", label: "handheld-ugc-vlog", confidence: "high" },
  ];
  const { rows, missing, rejected } = validateLabels(raw, ["a", "b", "c", "d", "e"], known);
  assert.deepEqual(rows.map((r) => r.slug), ["a", "b", "c"]);
  assert.equal(rows[2].confidence, "low", "unknown confidence degrades to low, never to high");
  assert.deepEqual(missing, ["d", "e"]);
  assert.equal(rejected.length, 3);
});

test("decide writes only confident known labels; low confidence and new classes wait for a human", () => {
  const rows = [
    { slug: "a", label: "food-asmr", confidence: "high" },
    { slug: "b", label: "handheld-ugc-vlog", confidence: "low" },
    { slug: "c", label: "new:night-market", confidence: "high" },
    { slug: "d", label: "unclear", confidence: "med" },
    { slug: "e", label: "unclear", confidence: "low" },
  ];
  const { assign, deferred, candidates } = decide(rows, known);
  assert.deepEqual(assign, { a: "food-asmr", d: null });
  assert.deepEqual(deferred.map((x) => x.slug), ["b", "c", "e"]);
  assert.deepEqual(candidates, { "night-market": ["c"] });
});

test("evaluateGates fails on missing labels, too many low-confidence rows, or a template spiking", () => {
  const rows = Array.from({ length: 10 }, (_, i) => ({ slug: `s${i}`, label: "food-asmr", confidence: i < 3 ? "low" : "high" }));
  const g1 = evaluateGates({ todoCount: 11, rows, missing: ["x"], assign: {}, beforeCounts: {} });
  assert.equal(g1.gates[0].pass, false);
  assert.equal(g1.gates[1].pass, false, "30% low confidence is over the 20% cap");
  const assign = Object.fromEntries(Array.from({ length: SPIKE_MIN_ADDED }, (_, i) => [`s${i}`, "food-asmr"]));
  const g2 = evaluateGates({ todoCount: SPIKE_MIN_ADDED, rows: Object.keys(assign).map((slug) => ({ slug, label: "food-asmr", confidence: "high" })), missing: [], assign, beforeCounts: { "food-asmr": 6 } });
  assert.equal(g2.gates[2].pass, false, "a template that more than doubles in one week is flagged");
  const g3 = evaluateGates({ todoCount: SPIKE_MIN_ADDED, rows: [], missing: [], assign, beforeCounts: { "food-asmr": 200 } });
  assert.equal(g3.gates[2].pass, true, "the same growth on a big template is normal");
  assert.equal(g3.added["food-asmr"], SPIKE_MIN_ADDED);
});

test("buildLabelPrompt lists every template id and one JSON line per case; digestCase drops pipeline tags", () => {
  const d = digestCase({ slug: "a", title: " T ", tags: ["source-x", "vlog", "auto-approved"], summary: "s", promptFull: "p ".repeat(600), heatScore: 9 });
  assert.deepEqual(d.tags, ["vlog"]);
  assert.ok(d.prompt.length <= 650);
  const p = buildLabelPrompt([{ id: "food-asmr", title: { zh: "美食" }, useWhen: { zh: "吃播" } }], [d]);
  assert.match(p, /- food-asmr｜美食｜吃播/);
  assert.match(p, /\{"slug":"a"/);
  assert.equal(chunk([1, 2, 3, 4, 5], 2).length, 3);
});

test("renderReport states the outcome first and never claims a push that did not happen", () => {
  const base = { date: "2026-10-05", todoCount: 3, assign: { a: "food-asmr" }, deferred: [{ slug: "b", label: "new:x", confidence: "high", reason: "new class", why: "" }], totalCases: 10, filedAfter: 8, added: { "food-asmr": 1 }, beforeCounts: { "food-asmr": 6 }, candidates: { x: ["b"] }, notes: [], gates: [{ name: "g", pass: true, detail: "ok" }], checks: [{ name: "npm test", pass: true, detail: "ok" }] };
  assert.match(renderReport({ ...base, pushed: false, pushEnabled: false }), /\*\*结论：闸门全过，自动推送未开启，本次只出报告\*\*/);
  assert.match(renderReport({ ...base, pushed: true, commit: "abc1234", pushEnabled: true }), /已推送（abc1234）/);
  assert.match(renderReport({ ...base, pushed: false, pushEnabled: true, gates: [{ name: "g", pass: false, detail: "bad" }] }), /有闸门未过，未推送/);
});

test("interpretModelOutput surfaces the CLI's real error and marks auth or quota failures as fatal", () => {
  const ok = interpretModelOutput(JSON.stringify({ is_error: false, result: "[]" }));
  assert.deepEqual(ok, { text: "[]", error: null, fatal: false });
  const auth = interpretModelOutput(JSON.stringify({ is_error: true, result: "Failed to authenticate: OAuth session expired and could not be refreshed" }));
  assert.match(auth.error, /OAuth session expired/);
  assert.equal(auth.fatal, true, "re-running an expired login is pointless");
  const transient = interpretModelOutput(JSON.stringify({ is_error: true, result: "upstream 503" }));
  assert.equal(transient.fatal, false);
  assert.match(interpretModelOutput("").error, /空输出/);
  assert.equal(interpretModelOutput("not json").fatal, false);
});

test("review: agree keeps the proposed label, disagree with an unknown id degrades to unclear, uncovered slugs are reported", () => {
  const items = [{ slug: "a", proposed: "food-asmr" }, { slug: "b", proposed: "food-asmr" }, { slug: "c", proposed: "handheld-ugc-vlog" }];
  const raw = [
    { slug: "a", verdict: "agree", label: "WRONG", why: "" },
    { slug: "b", verdict: "disagree", label: "handheld-ugc-vlog", why: "是 vlog" },
    { slug: "zzz", verdict: "agree", label: "food-asmr" },
  ];
  const { reviews, missing } = validateReviews(raw, items, known);
  assert.deepEqual(reviews.map((r) => [r.slug, r.verdict, r.label]), [["a", "agree", "food-asmr"], ["b", "disagree", "handheld-ugc-vlog"]]);
  assert.deepEqual(missing, ["c"]);
  const bad = validateReviews([{ slug: "a", verdict: "disagree", label: "nope" }], items, known);
  assert.equal(bad.reviews[0].label, "unclear");
  assert.match(buildReviewPrompt([{ id: "food-asmr", title: { zh: "美食" }, useWhen: { zh: "吃播" } }], items), /proposed 是标注员定的标签/);
});

test("applyReview drops disagreed and uncovered cases from the write set and the gate counts both", () => {
  const assign = { a: "food-asmr", b: "food-asmr", c: "handheld-ugc-vlog", d: null };
  const reviews = [{ slug: "a", verdict: "agree", label: "food-asmr", why: "" }, { slug: "b", verdict: "disagree", label: "handheld-ugc-vlog", why: "vlog" }];
  const out = applyReview(assign, reviews, ["c"]);
  assert.deepEqual(out.assign, { a: "food-asmr", d: null }, "null stays, agreed stays, disagreed and uncovered go");
  assert.deepEqual(out.deferred.map((x) => [x.slug, x.reason]), [["b", "reviewer disagrees → handheld-ugc-vlog"], ["c", "reviewer did not cover"]]);
  assert.equal(out.disagreed.length, 1);
  assert.equal(reviewGate(2, out.disagreed, ["c"]).pass, false, "2 of 3 problematic is way over 25%");
  assert.equal(reviewGate(20, [out.disagreed[0]], []).pass, true);
});

test("validateLabels accepts a template's zh/en title as an alias for its id instead of discarding the row", () => {
  const aliases = buildLabelAliases([{ id: "food-asmr", title: { en: "Food ASMR", zh: "美食特写与吃播 ASMR" } }]);
  const { rows, rejected } = validateLabels([{ slug: "a", label: "美食特写与吃播 ASMR", confidence: "high" }, { slug: "b", label: "FoodASMR", confidence: "high" }, { slug: "c", label: "美食", confidence: "high" }], ["a", "b", "c"], known, aliases);
  assert.deepEqual(rows.map((r) => [r.slug, r.label]), [["a", "food-asmr"], ["b", "food-asmr"]]);
  assert.equal(rejected.length, 1, "a non-matching phrase is still rejected");
});

test("partitionByBaseline separates new cases from carryover and falls back to strict mode when baseline is unavailable", () => {
  const cases = [{ slug: "fresh1" }, { slug: "old1" }, { slug: "old2" }];
  const fallback = partitionByBaseline(cases, null);
  assert.equal(fallback.baselineActive, false);
  assert.deepEqual(fallback.newCases.map((c) => c.slug), ["fresh1", "old1", "old2"]);
  assert.deepEqual(fallback.skippedCarryover, []);

  const recent = partitionByBaseline(cases, { prevSlugs: new Set(["old1", "old2"]), templatesChanged: false, daysSinceBaseline: 7 });
  assert.equal(recent.baselineActive, true);
  assert.deepEqual(recent.newCases.map((c) => c.slug), ["fresh1"]);
  assert.deepEqual(recent.dueCarryover, []);
  assert.deepEqual(recent.skippedCarryover.map((c) => c.slug), ["old1", "old2"]);

  const dueByAge = partitionByBaseline(cases, { prevSlugs: new Set(["old1", "old2"]), templatesChanged: false, daysSinceBaseline: 28 });
  assert.deepEqual(dueByAge.dueCarryover.map((c) => c.slug), ["old1", "old2"]);
  assert.deepEqual(dueByAge.skippedCarryover, []);

  const dueByTpl = partitionByBaseline(cases, { prevSlugs: new Set(["old1", "old2"]), templatesChanged: true, daysSinceBaseline: 3 });
  assert.deepEqual(dueByTpl.dueCarryover.map((c) => c.slug), ["old1", "old2"]);
});

test("evaluateGates scopes low-confidence gate to new cases, applies <=2 small-batch cap, and enforces 5% unassigned backlog cap", () => {
  const rowsPass = [
    { slug: "n1", label: "food-asmr", confidence: "low" },
    { slug: "n2", label: "food-asmr", confidence: "low" },
    { slug: "n3", label: "food-asmr", confidence: "high" },
    { slug: "old1", label: "unclear", confidence: "low" },
  ];
  const g1 = evaluateGates({ todoCount: 4, rows: rowsPass, missing: [], assign: {}, beforeCounts: {}, newSlugs: new Set(["n1", "n2", "n3"]), remainingUnassigned: 42, totalCases: 1200 });
  assert.equal(g1.gates[1].pass, true, "2 low in small new batch passes even with carryover low");
  assert.equal(g1.gates[2].pass, true, "42/1200 = 3.5% <= 5%");

  const g2 = evaluateGates({ todoCount: 5, rows: [...rowsPass, { slug: "n4", label: "unclear", confidence: "low" }], missing: [], assign: {}, beforeCounts: {}, newSlugs: new Set(["n1", "n2", "n3", "n4"]), remainingUnassigned: 61, totalCases: 1200 });
  assert.equal(g2.gates[1].pass, false, "3 low in small new batch fails");
  assert.equal(g2.gates[2].pass, false, "61/1200 = 5.1% exceeds 5% backlog cap");
  assert.equal(evaluateBacklogGate(60, 1200).pass, true);
  assert.equal(evaluateBacklogGate(61, 1200).pass, false);

  const gZero = evaluateGates({ todoCount: 1, rows: [{ slug: "old1", label: "unclear", confidence: "low" }], missing: [], assign: {}, beforeCounts: {}, newSlugs: new Set(), remainingUnassigned: 20, totalCases: 1200 });
  assert.equal(gZero.gates[1].pass, true);
});

test("decide never writes null for carryover unclear cases so they remain eligible when templates change", () => {
  const baseline = { prevSlugs: new Set(["old-h", "old-m", "old-l"]), templatesChanged: false, daysSinceBaseline: 28 };
  const initial = [{ slug: "old-h" }, { slug: "old-m" }, { slug: "old-l" }, { slug: "new-u" }];
  const { dueCarryover } = partitionByBaseline(initial, baseline);
  const carryoverSlugs = new Set(dueCarryover.map((c) => c.slug));
  const { rows } = validateLabels(
    [
      { slug: "old-h", label: "unclear", confidence: "high", why: "still ambiguous" },
      { slug: "old-m", label: "unclear", confidence: "med", why: "still ambiguous" },
      { slug: "old-l", label: "unclear", confidence: "low", why: "still ambiguous" },
      { slug: "new-u", label: "unclear", confidence: "high", why: "non-template" },
    ],
    ["old-h", "old-m", "old-l", "new-u"],
    known
  );
  const { assign, deferred } = decide(rows, known, { carryoverSlugs });
  assert.deepEqual(assign, { "new-u": null }, "only new unclear writes null; carryover never writes null");
  assert.deepEqual(
    deferred.map((d) => [d.slug, d.reason]),
    [
      ["old-h", "carryover unclear"],
      ["old-m", "carryover unclear"],
      ["old-l", "low confidence"],
    ]
  );
  const remaining = initial.filter((c) => !(c.slug in assign));
  const afterTemplateChange = partitionByBaseline(remaining, { ...baseline, templatesChanged: true, daysSinceBaseline: 1 });
  assert.deepEqual(afterTemplateChange.dueCarryover.map((c) => c.slug), ["old-h", "old-m", "old-l"]);
});

test("run-weekly-taxonomy.sh via /bin/bash -s handles UTF-8 variable boundaries, stdin-reading node, exit codes 0/2/1, and fail report", () => {
  const scriptPath = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "run-weekly-taxonomy.sh");
  const scriptContent = fs.readFileSync(scriptPath, "utf8");
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "weekly-taxonomy-sh-"));
  try {
    const bareRepo = path.join(tmpRoot, "origin.git");
    const workClone = path.join(tmpRoot, "clone");
    const fakeBin = path.join(tmpRoot, "bin");
    fs.mkdirSync(fakeBin, { recursive: true });

    const gitEnv = {
      ...process.env,
      GIT_AUTHOR_NAME: "Test",
      GIT_AUTHOR_EMAIL: "test@example.com",
      GIT_COMMITTER_NAME: "Test",
      GIT_COMMITTER_EMAIL: "test@example.com",
    };
    assert.equal(spawnSync("git", ["init", "--bare", "-b", "main", bareRepo], { env: gitEnv }).status, 0);
    assert.equal(spawnSync("git", ["clone", bareRepo, workClone], { env: gitEnv }).status, 0);
    fs.mkdirSync(path.join(workClone, "scripts"), { recursive: true });
    fs.writeFileSync(path.join(workClone, "scripts", "weekly-taxonomy.mjs"), "// stub\n");
    assert.equal(spawnSync("git", ["-C", workClone, "add", "."], { env: gitEnv }).status, 0);
    assert.equal(spawnSync("git", ["-C", workClone, "commit", "-m", "init"], { env: gitEnv }).status, 0);
    assert.equal(spawnSync("git", ["-C", workClone, "push", "-u", "origin", "main"], { env: gitEnv }).status, 0);

    // Stub node that drains stdin (would corrupt bash -s if stdin were not detached) and exits with FAKE_NODE_EXIT.
    const fakeNode = path.join(fakeBin, "node");
    fs.writeFileSync(fakeNode, "#!/bin/sh\ncat >/dev/null\necho \"FAKE_NODE_EXIT=${FAKE_NODE_EXIT}\"\nexit \"${FAKE_NODE_EXIT:-0}\"\n", { mode: 0o755 });
    // No-op osascript stub so tests never pop desktop notifications.
    const fakeOsascript = path.join(fakeBin, "osascript");
    fs.writeFileSync(fakeOsascript, "#!/bin/sh\nexit 0\n", { mode: 0o755 });

    for (const code of [0, 2, 1]) {
      const fakeHome = path.join(tmpRoot, `home-${code}`);
      fs.mkdirSync(fakeHome, { recursive: true });
      const res = spawnSync("/bin/bash", ["-s", "--", "--push"], {
        input: scriptContent,
        encoding: "utf8",
        env: {
          PATH: `${fakeBin}:/usr/bin:/bin`,
          HOME: fakeHome,
          LC_ALL: "en_US.UTF-8",
          LANG: "en_US.UTF-8",
          WEEKLY_REPO_DIR: workClone,
          FAKE_NODE_EXIT: String(code),
        },
      });
      assert.equal(res.status, code, `expected exit ${code}, got ${res.status}, stderr=${res.stderr}`);
      assert.doesNotMatch(res.stderr || "", /unbound variable/i);
      const logText = fs.readFileSync(path.join(fakeHome, ".awesome-seedance-weekly", "weekly.log"), "utf8");
      assert.match(logText, new RegExp(`weekly taxonomy 结束：exit ${code}（0 全过`));

      const reportDir = path.join(fakeHome, "Downloads", "awesome-seedance-weekly");
      const reports = fs.readdirSync(reportDir).filter((f) => f.endsWith(".md"));
      if (code === 1) {
        assert.equal(reports.length, 1, "exit 1 without runner report must write fail_report");
        const rep = fs.readFileSync(path.join(reportDir, reports[0]), "utf8");
        assert.match(rep, /失败步骤：node scripts\/weekly-taxonomy\.mjs（exit 1）/);
        assert.match(rep, /专用 clone：.+。日志：.+。/);
        assert.match(logText, /ABORT：node scripts\/weekly-taxonomy\.mjs（exit 1） 失败/);
      } else {
        assert.equal(reports.length, 0, `exit ${code} should not create a prep fail_report`);
      }
    }
  } finally {
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }
});

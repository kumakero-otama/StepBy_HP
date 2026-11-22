"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "../scripts/main.js"), "utf8");
const flush = async () => { for (let i = 0; i < 12; i++) await Promise.resolve(); };

async function main() {
  const listeners = {};
  const selections = {};
  for (const selector of ["[data-ranking-period]", "[data-stats-trend-period]", "[data-user-trend-period]"]) {
    selections[selector] = { value: "7", addEventListener: (_, fn) => { listeners[selector] = fn; } };
  }
  const calls = [];
  const releases = [];
  let timer;
  const document = {
    visibilityState: "visible",
    querySelector: selector => selections[selector] || {},
    addEventListener: (event, fn) => { listeners[event] = fn; }
  };
  // Exercise the real initialization, selection handlers and refresh coordinator;
  // substitute panel rendering/network work with controllable pending promises.
  let script = source.slice(source.lastIndexOf("(function () {"));
  for (const name of ["loadStats", "loadStatsTrend", "loadUserTrend", "loadRanking"]) {
    const state = { loadStats: "null", loadStatsTrend: "currentTrendDays", loadUserTrend: "currentUserTrendDays", loadRanking: "currentRankingDays" }[name];
    script = script.replace(new RegExp(`  async function ${name}\\(\\) \\{[\\s\\S]*?\\n  \\}`),
      `  async function ${name}() { await panel("${name}", ${state});\n  }`);
  }
  vm.runInNewContext(script, {
    document, URL, console,
    window: { location: { href: "https://example.test/" }, setInterval: (fn, delay) => { assert.equal(delay, 60000); timer = fn; } },
    panel: (name, days) => { calls.push([name, days]); return new Promise(resolve => releases.push(resolve)); }
  });
  assert.equal(calls.length, 4, "initial visible load");
  timer(); listeners.visibilitychange();
  assert.equal(calls.length, 4, "busy panels never overlap");
  selections["[data-ranking-period]"].value = "30";
  listeners["[data-ranking-period]"]();
  selections["[data-ranking-period]"].value = "90";
  listeners["[data-ranking-period]"]();
  releases.splice(0).forEach(resolve => resolve());
  await flush();
  assert.deepEqual(calls.at(-1), ["loadRanking", 90], "coalesce period changes to latest selection");
  releases.splice(0).forEach(resolve => resolve());
  await flush();
  document.visibilityState = "hidden";
  timer(); listeners.visibilitychange();
  assert.equal(calls.length, 5, "hidden tabs do not refresh");
  document.visibilityState = "visible";
  listeners.visibilitychange();
  assert.equal(calls.length, 9, "returning to tab refreshes every panel");
  assert.deepEqual(calls.at(-1), ["loadRanking", 90], "refresh preserves selected period");
  releases.splice(0).forEach(resolve => resolve());
  await flush();
  timer();
  assert.equal(calls.length, 13, "visible interval refreshes again after completion");

  let fetchCount = 0;
  let finishFetch;
  const functions = source.slice(source.indexOf("  function fetchJson(url)"), source.indexOf("  function setStatsStatus"));
  const context = vm.createContext({
    pendingJsonRequests: new Map(),
    fetch: (_, options) => { assert.equal(options.cache, "no-store"); fetchCount++; return new Promise(resolve => { finishFetch = () => resolve({ ok: true, json: async () => ({ totalUsers: 4 }) }); }); }
  });
  vm.runInContext(functions, context);
  const first = context.fetchJson("https://example.test/api/stats?date=2026-11-22");
  assert.equal(first, context.fetchJson("https://example.test/api/stats?date=2026-11-22"));
  assert.equal(fetchCount, 1, "identical in-flight stats requests are shared");
  finishFetch(); await first;
  const second = context.fetchJson("https://example.test/api/stats?date=2026-11-22");
  assert.equal(fetchCount, 2, "completed requests do not cache stale values");
  finishFetch(); await second;
  console.log("Stats refresh: visibility, 60s interval, serialization, periods and request deduplication passed");
}

main().catch(error => { console.error(error); process.exitCode = 1; });

"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const source = fs.readFileSync(path.join(root, "scripts/main.js"), "utf8");
const functions = source.slice(source.indexOf("  function formatDateParam("), source.indexOf("  function formatDateLabel("));
const originalTimezone = process.env.TZ;
try {
  for (const timezone of ["UTC", "Asia/Tokyo", "America/Los_Angeles", "Pacific/Kiritimati"]) {
    process.env.TZ = timezone;
    for (const [instant, expected] of [
      ["2026-11-22T14:59:59.999Z", "2026-11-22"],
      ["2026-11-22T15:00:00.000Z", "2026-11-23"],
      ["2026-12-31T15:00:00.000Z", "2027-01-01"],
      ["2026-03-08T15:00:00.000Z", "2026-03-09"]
    ]) {
      const RealDate = Date;
      class FixedDate extends RealDate {
        constructor(...args) { super(...(args.length ? args : [instant])); }
      }
      const context = vm.createContext({ Date: FixedDate, Intl, toNumber: Number });
      vm.runInContext(functions, context);
      assert.equal(context.getTodayDateParam(), expected, `${timezone}: ${instant}`);
      assert.equal(context.formatDateParam(new RealDate(instant)), expected);
      for (const days of [1, 7, 30, 90, 365]) {
        const dates = Array.from(context.getTrendDateParams(days));
        assert.equal(dates.length, Math.min(days, 10));
        assert.equal(dates.at(-1), expected, "latest point is current JST date");
        const start = new RealDate(`${expected}T00:00:00Z`);
        start.setUTCDate(start.getUTCDate() - days + 1);
        assert.equal(dates[0], start.toISOString().slice(0, 10));
        assert.deepEqual(dates, [...new Set(dates)].sort(), "samples are ordered and unique");
      }
    }
  }
} finally {
  if (originalTimezone === undefined) delete process.env.TZ;
  else process.env.TZ = originalTimezone;
}
const home = fs.readFileSync(path.join(root, "index.html"), "utf8");
assert.equal((home.match(/>日本時間<\/p>/g) || []).length, 2, "both graphs disclose JST");
assert.match(fs.readFileSync(path.join(root, "scripts/i18n.js"), "utf8"), /"日本時間": "Japan Standard Time"/);
console.log("Stats dates: JST midnight, year boundary, DST, device timezone independence and labels passed");

import assert from "node:assert/strict";
import { test } from "node:test";
import { isBookableDate } from "../src/lib/site.ts";

test("event date is checked against today in New Zealand, not UTC", () => {
  // 11:30 UTC on 13 Dec is 00:30 on 14 Dec in Auckland (NZDT).
  const now = new Date("2026-12-13T11:30:00Z");
  assert.equal(isBookableDate("2026-12-13", now), false);
  assert.equal(isBookableDate("2026-12-14", now), true);
  assert.equal(isBookableDate("2027-01-02", now), true);
  assert.equal(isBookableDate("not-a-date", now), false);
});

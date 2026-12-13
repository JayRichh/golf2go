import assert from "node:assert/strict";
import { test } from "node:test";
import { MAX_AGE_MS, MIN_AGE_MS, formTokenProblem, issueFormToken } from "../src/lib/form-token.ts";

const secret = "test-secret";
const t0 = 1_800_000_000_000;

test("a token is good once a person could have filled the form", () => {
  const token = issueFormToken(secret, t0);
  assert.equal(formTokenProblem(token, secret, t0 + MIN_AGE_MS), null);
  assert.equal(formTokenProblem(token, secret, t0 + MAX_AGE_MS), null);
});

test("missing, forged, instant and day-old tokens are refused", () => {
  const token = issueFormToken(secret, t0);
  assert.equal(formTokenProblem(undefined, secret, t0), "missing");
  assert.equal(formTokenProblem("nonsense", secret, t0), "missing");
  assert.equal(formTokenProblem(`${t0 + 1}.${token.split(".")[1]}`, secret, t0 + 10_000), "bad_signature");
  assert.equal(formTokenProblem(issueFormToken("other-secret", t0), secret, t0 + 10_000), "bad_signature");
  assert.equal(formTokenProblem(`${t0}.${"é".repeat(64)}`, secret, t0 + 10_000), "bad_signature");
  assert.equal(formTokenProblem(token, secret, t0 + MIN_AGE_MS - 1), "too_fast");
  assert.equal(formTokenProblem(token, secret, t0 + MAX_AGE_MS + 1), "expired");
});

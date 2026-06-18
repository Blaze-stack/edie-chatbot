import assert from "node:assert/strict";
import test from "node:test";

import { chooseReply, normalizeMessage, uniquePatterns } from "../src/edie.js";

test("normalizeMessage removes links and mention markup", () => {
  assert.equal(normalizeMessage("hi <@123> https://example.com"), "hi");
});

test("uniquePatterns deduplicates case-insensitively", () => {
  assert.deepEqual(uniquePatterns(["Hello", " hello ", "world"]), ["Hello", "world"]);
});

test("chooseReply prefers a related pattern", () => {
  const reply = chooseReply(["build useful tools", "random"], "can we build tools?", () => 0.9);
  assert.equal(reply, "build useful tools");
});

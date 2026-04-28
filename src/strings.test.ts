import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { capitalize, truncate } from "./strings.js";

describe("strings", () => {
  it("capitalizes a string", () => {
    assert.equal(capitalize("hello"), "Hello");
  });

  it("handles empty string", () => {
    assert.equal(capitalize(""), "");
  });

  it("truncates long strings", () => {
    assert.equal(truncate("hello world", 5), "hello...");
  });

  it("does not truncate short strings", () => {
    assert.equal(truncate("hi", 5), "hi");
  });
});

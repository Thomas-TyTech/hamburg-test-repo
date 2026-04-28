import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { capitalize, truncate, reverse, camelToKebab } from "./strings.js";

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

  it("reverses a string", () => {
    assert.equal(reverse("hello"), "olleh");
  });

  it("reverses empty string", () => {
    assert.equal(reverse(""), "");
  });

  it("reverses single character", () => {
    assert.equal(reverse("a"), "a");
  });

  it("reverses string with spaces", () => {
    assert.equal(reverse("hello world"), "dlrow olleh");
  });

  it("converts camelCase to kebab-case", () => {
    assert.equal(camelToKebab("helloWorld"), "hello-world");
  });

  it("converts multiple uppercase letters", () => {
    assert.equal(camelToKebab("helloWorldTest"), "hello-world-test");
  });

  it("handles empty string in camelToKebab", () => {
    assert.equal(camelToKebab(""), "");
  });

  it("handles single character in camelToKebab", () => {
    assert.equal(camelToKebab("a"), "a");
  });

  it("handles all lowercase in camelToKebab", () => {
    assert.equal(camelToKebab("hello"), "hello");
  });

  it("handles string starting with uppercase", () => {
    assert.equal(camelToKebab("HelloWorld"), "hello-world");
  });
});

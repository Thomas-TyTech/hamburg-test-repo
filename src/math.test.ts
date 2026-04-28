import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { add, subtract, multiply } from "./math.js";

describe("math", () => {
  it("adds two numbers", () => {
    assert.equal(add(2, 3), 5);
  });

  it("subtracts two numbers", () => {
    assert.equal(subtract(5, 3), 2);
  });

  it("multiplies two numbers", () => {
    assert.equal(multiply(3, 4), 12);
  });
});

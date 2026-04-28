import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { add, subtract, multiply, divide } from "./math.js";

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

  it("divides two numbers", () => {
    assert.equal(divide(10, 2), 5);
  });

  it("throws an error when dividing by zero", () => {
    assert.throws(() => divide(10, 0), {
      message: "Cannot divide by zero",
    });
  });
});

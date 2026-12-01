"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");

require("../polyfillsDeepDive.js");
require("../advancedPromisePolyfills.js");

test("myMap transforms values and preserves sparse holes", () => {
    const input = [1, , 3];
    const output = input.myMap((value) => value * 2);
    assert.equal(output[0], 2);
    assert.equal(1 in output, false);
    assert.equal(output[2], 6);
});

test("myFilter returns only matching values", () => {
    assert.deepEqual([1, 2, 3, 4].myFilter((value) => value % 2 === 0), [2, 4]);
});

test("myReduce supports initial and omitted initial values", () => {
    assert.equal([1, 2, 3].myReduce((sum, value) => sum + value, 0), 6);
    assert.equal([, 2, , 4].myReduce((sum, value) => sum + value), 6);
});

test("myReduce throws for an empty array without an initial value", () => {
    assert.throws(() => [].myReduce((sum, value) => sum + value), TypeError);
});

test("myAll preserves input order and accepts non-promise values", async () => {
    const result = await Promise.myAll([
        new Promise((resolve) => setTimeout(() => resolve("later"), 10)),
        Promise.resolve("sooner"),
        3
    ]);
    assert.deepEqual(result, ["later", "sooner", 3]);
});

test("myAll resolves an empty iterable", async () => {
    assert.deepEqual(await Promise.myAll([]), []);
});

test("myAll rejects when an input rejects", async () => {
    await assert.rejects(
        Promise.myAll([Promise.resolve(1), Promise.reject(new Error("failure"))]),
        /failure/
    );
});

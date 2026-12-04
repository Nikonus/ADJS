"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");

test("Map accepts object keys and preserves insertion order", () => {
    const first = { id: 1 };
    const second = { id: 2 };
    const map = new Map([[first, "admin"], [second, "editor"]]);

    assert.equal(map.get(first), "admin");
    assert.equal(map.has({ id: 1 }), false);
    assert.deepEqual([...map.values()], ["admin", "editor"]);
});

test("Map treats NaN keys as equal", () => {
    const map = new Map([[NaN, "found"]]);
    assert.equal(map.get(Number("not-a-number")), "found");
});

test("Set removes duplicates and preserves first insertion order", () => {
    const values = new Set(["home", "about", "home", "contact", "about"]);
    assert.deepEqual([...values], ["home", "about", "contact"]);
});

test("Set uses value equality for primitives and reference equality for objects", () => {
    const item = { id: 1 };
    const values = new Set([1, 1, item, item, { id: 1 }]);

    assert.equal(values.size, 3);
    assert.equal(values.has(item), true);
    assert.equal(values.has({ id: 1 }), false);
});

test("WeakMap stores values against object keys without exposing iteration", () => {
    const key = {};
    const values = new WeakMap([[key, "private metadata"]]);

    assert.equal(values.get(key), "private metadata");
    assert.equal(values.has(key), true);
    assert.equal(typeof values[Symbol.iterator], "undefined");
    assert.equal("size" in values, false);
});

test("WeakSet tracks object membership", () => {
    const item = {};
    const values = new WeakSet([item]);

    assert.equal(values.has(item), true);
    assert.equal(values.has({}), false);
});

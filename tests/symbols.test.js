"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");

test("Symbol creates unique values even with matching descriptions", () => {
    assert.notEqual(Symbol("id"), Symbol("id"));
});

test("symbol-keyed properties do not appear in Object.keys or JSON", () => {
    const key = Symbol("metadata");
    const record = { name: "Aarav", [key]: 42 };

    assert.deepEqual(Object.keys(record), ["name"]);
    assert.equal(JSON.stringify(record), '{"name":"Aarav"}');
    assert.equal(record[key], 42);
});

test("reflection can discover symbol-keyed properties", () => {
    const key = Symbol("metadata");
    const record = { [key]: true };

    assert.deepEqual(Object.getOwnPropertySymbols(record), [key]);
    assert.deepEqual(Reflect.ownKeys(record), [key]);
});

test("Symbol.for shares keys through the global symbol registry", () => {
    const first = Symbol.for("adjs.cache");
    const second = Symbol.for("adjs.cache");

    assert.equal(first, second);
    assert.equal(Symbol.keyFor(first), "adjs.cache");
    assert.equal(Symbol.keyFor(Symbol("adjs.cache")), undefined);
});

test("object spread copies enumerable symbol properties", () => {
    const key = Symbol("id");
    const original = { [key]: 101 };
    const copy = { ...original };

    assert.equal(copy[key], 101);
    assert.deepEqual(Object.getOwnPropertySymbols(copy), [key]);
});

test("Symbol.toPrimitive can customize string and numeric conversion", () => {
    const value = {
        amount: 250,
        [Symbol.toPrimitive](hint) {
            return hint === "number" ? this.amount : "INR " + this.amount;
        },
    };

    assert.equal(Number(value), 250);
    assert.equal(String(value), "INR 250");
});

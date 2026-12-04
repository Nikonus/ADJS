"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");

test("optional chaining safely reads missing nested properties", () => {
    const user = { profile: { name: "Aarav", contact: null } };

    assert.equal(user.profile?.name, "Aarav");
    assert.equal(user.profile?.address?.city, undefined);
    assert.equal(user.profile?.contact?.phone, undefined);
});

test("optional calls and indexed access return undefined when unavailable", () => {
    const service = { run(value) { return value * 2; } };
    const items = ["a", "b"];

    assert.equal(service.run?.(4), 8);
    assert.equal(service.stop?.(), undefined);
    assert.equal(items?.[9], undefined);
});

test("nullish coalescing preserves falsy values", () => {
    assert.equal(0 ?? 10, 0);
    assert.equal(false ?? true, false);
    assert.equal("" ?? "fallback", "");
    assert.equal(null ?? "fallback", "fallback");
    assert.equal(undefined ?? "fallback", "fallback");
});

test("nullish assignment only writes when the value is nullish", () => {
    const config = { timeout: null, retries: 0 };

    config.timeout ??= 5000;
    config.retries ??= 3;

    assert.deepEqual(config, { timeout: 5000, retries: 0 });
});

test("try/catch receives thrown Error instances", () => {
    class ValidationError extends Error {
        constructor(message) {
            super(message);
            this.name = "ValidationError";
        }
    }

    assert.throws(
        () => { throw new ValidationError("Invalid input"); },
        (error) => error instanceof ValidationError &&
            error.name === "ValidationError" &&
            error.message === "Invalid input"
    );
});

test("Error cause preserves the original failure", () => {
    const original = new Error("disk unavailable");
    const wrapped = new Error("configuration could not be loaded", { cause: original });

    assert.equal(wrapped.cause, original);
    assert.equal(wrapped.cause.message, "disk unavailable");
});

test("async functions expose rejected promises that can be caught", async () => {
    const operation = async () => {
        throw new Error("request failed");
    };

    await assert.rejects(operation(), /request failed/);
});

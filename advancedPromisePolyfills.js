"use strict";

// EDUCATIONAL Promise.all POLYFILL
// Promise.all accepts an iterable, preserves input order, resolves when all
// inputs fulfill, and rejects as soon as an input rejects.

if (!Promise.myAll) {
    Object.defineProperty(Promise, "myAll", {
        configurable: true,
        writable: true,
        value: function (iterable) {
            return new Promise((resolve, reject) => {
                // Array.from also validates the iterable and converts values
                // into an indexed collection. Errors are caught by the
                // Promise constructor and reject the returned promise.
                const items = Array.from(iterable);
                const results = new Array(items.length);

                if (items.length === 0) {
                    resolve(results);
                    return;
                }

                let fulfilledCount = 0;

                items.forEach((item, index) => {
                    Promise.resolve(item).then(
                        (value) => {
                            results[index] = value;
                            fulfilledCount++;

                            if (fulfilledCount === items.length) {
                                resolve(results);
                            }
                        },
                        reject
                    );
                });
            });
        }
    });
}

// EXAMPLES
const first = Promise.resolve(10);
const second = new Promise((resolve) => setTimeout(() => resolve(20), 100));
const third = 30; // Non-promise values are accepted.

Promise.myAll([first, second, third])
    .then((values) => console.log("Resolved in input order:", values))
    .catch((error) => console.error("Rejected:", error));

// Empty iterable resolves to an empty array.
Promise.myAll([]).then(console.log); // []

// A rejection rejects the aggregate promise.
Promise.myAll([Promise.resolve("ok"), Promise.reject(new Error("failed"))])
    .then(console.log)
    .catch((error) => console.log("Expected rejection:", error.message));

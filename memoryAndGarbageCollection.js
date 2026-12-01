"use strict";

// MEMORY MANAGEMENT AND GARBAGE COLLECTION

// JavaScript manages memory automatically. Developers still need to avoid
// retaining references longer than necessary.

// 1. MEMORY LIFECYCLE
// Allocation: memory is reserved for values and objects.
// Usage: the program reads or changes those values.
// Release: unreachable memory becomes eligible for garbage collection.

// 2. REACHABILITY
// Modern JavaScript engines commonly use tracing garbage collectors.
// They start from roots (such as active execution contexts and globals),
// mark reachable objects, and reclaim unreachable objects.
// Exact collection timing is engine-controlled.

// 3. COMMON SOURCES OF UNNECESSARY RETENTION

// A. Accidental globals are prevented by strict mode.
function createLocalValue() {
    const localValue = "Scoped value";
    return localValue;
}

// B. Long-lived timers can retain values through their closures.
// Always keep the timer handle when the work may need to be stopped.
function startPolling(data, intervalMs = 1000) {
    const timerId = setInterval(() => {
        console.log("Polling:", data);
    }, intervalMs);

    return function stopPolling() {
        clearInterval(timerId);
    };
}

const stopPolling = startPolling({ status: "active" });
stopPolling(); // Stop immediately in this demonstration.

// C. Closures retain variables they need. This is useful, not automatically
// a memory leak. A leak occurs when retained data is no longer needed.
function createCounter() {
    let count = 0;
    return () => ++count;
}

const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2

// 4. MAP VS WEAKMAP
// Map strongly retains its keys. WeakMap does not keep an object key alive
// solely because it is a key in that WeakMap.
let heavyObject = { id: 1, data: new Array(10_000).fill("data") };
const metadata = new WeakMap();
metadata.set(heavyObject, { label: "private metadata" });

heavyObject = null;
// The WeakMap entry may now be collected, but collection is not immediate
// or directly observable. WeakMap is not an enumerable collection.

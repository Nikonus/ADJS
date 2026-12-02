/**
 * JavaScript Execution Context & Call Stack
 *
 * Run: node executionContext.js
 *
 * An execution context is the specification-defined environment in which
 * JavaScript code is evaluated. It tracks the state needed to execute code,
 * including bindings and the current execution position.
 *
 * This file demonstrates observable behavior. Internal data structures and
 * exact implementation details are engine-specific.
 */

console.log("\n--- 1. Global execution ---");

console.log("var before declaration:", globalVar);

var globalVar = "initialized during declaration instantiation";

function globalFunction() {
  return "function declaration is available before its textual position";
}

console.log(globalFunction());

// A let/const binding exists before its declaration is evaluated, but cannot
// be accessed until initialization. Uncommenting this line throws ReferenceError.
// console.log(globalLet);

let globalLet = "initialized when execution reaches this declaration";
console.log("let after declaration:", globalLet);

console.log("\n--- 2. Nested function calls ---");

function first() {
  console.log("first: start");
  second();
  console.log("first: end");
}

function second() {
  console.log("second: start");
  third();
  console.log("second: end");
}

function third() {
  console.log("third: running");
}

first();

/*
 * Conceptual call-stack snapshots:
 *
 * After first() is called:
 *   TOP -> first
 *          global
 *
 * While second() runs:
 *   TOP -> second
 *          first
 *          global
 *
 * While third() runs:
 *   TOP -> third
 *          second
 *          first
 *          global
 *
 * A function return removes its execution context from the active call stack.
 * The stack follows LIFO: last in, first out.
 */

console.log("\n--- 3. Separate function invocations ---");

function createLabel(value) {
  const label = "label-" + value;
  console.log(label);
}

createLabel(1);
createLabel(2);

// Each invocation has its own local environment. The local label from one
// call is not the same binding as the local label from another call.

console.log("\n--- 4. Recursion ---");

function countDown(number) {
  if (number === 0) {
    console.log("Base case reached");
    return;
  }

  console.log(number);
  countDown(number - 1);
}

countDown(3);

/*
 * An unbounded recursive function can exhaust the engine's call-stack capacity:
 *
 * function recurseForever() {
 *   recurseForever();
 * }
 *
 * recurseForever(); // Eventually throws RangeError in common JS engines.
 *
 * Do not run the unbounded example as part of the normal demo.
 */

console.log("\n--- 5. Synchronous execution order ---");

console.log("A");

setTimeout(() => {
  console.log("C (timer callback)");
}, 0);

console.log("B");

/*
 * Expected order:
 * A
 * B
 * C (timer callback)
 *
 * The current synchronous JavaScript stack completes before the timer callback
 * can run. The event loop coordinates when queued callbacks are eligible to run;
 * it is a related but separate topic.
 */

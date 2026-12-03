"use strict";

// Map stores key-value pairs and accepts values of any type as keys.
const userRoles = new Map();

const user = { id: 1 };
userRoles.set(user, "admin");
userRoles.set("guest", "read-only");

console.log("Map size:", userRoles.size); // 2
console.log("Object key lookup:", userRoles.get(user)); // "admin"
console.log("Has guest:", userRoles.has("guest")); // true

// Map preserves insertion order and is directly iterable.
for (const [key, value] of userRoles) {
    console.log("Entry:", key, value);
}

// Map compares keys using SameValueZero semantics.
// NaN matches NaN; object keys match only by reference.
const values = new Map();
values.set(NaN, "not a number");
console.log("NaN lookup:", values.get(Number("invalid"))); // "not a number"

const anotherUser = { id: 1 };
console.log("Different object reference:", userRoles.has(anotherUser)); // false

// Convert between Map and arrays when needed.
const entries = Array.from(userRoles);
const rolesAgain = new Map(entries);
console.log("Copied Map size:", rolesAgain.size);

// Set stores unique values while preserving insertion order.
const visitedPages = new Set(["home", "about", "home"]);
visitedPages.add("contact");
visitedPages.add("about");

console.log("Unique pages:", [...visitedPages]); // ["home", "about", "contact"]
console.log("Visited contact:", visitedPages.has("contact")); // true
visitedPages.delete("about");
console.log("After deletion:", [...visitedPages]); // ["home", "contact"]

// Set uses SameValueZero: duplicate NaN values collapse into one entry.
const numbers = new Set([NaN, NaN, 1, 1, 2]);
console.log("Unique numbers:", [...numbers]); // [NaN, 1, 2]

// WeakMap keys must be objects (or non-registered symbols in supporting runtimes).
// WeakMap is not iterable and does not expose a size property.
const privateData = new WeakMap();
const session = {};
privateData.set(session, { tokenPresent: true });
console.log("WeakMap lookup:", privateData.get(session).tokenPresent); // true

// WeakSet tracks object membership without keeping objects alive by itself.
const processed = new WeakSet();
const request = {};
processed.add(request);
console.log("Already processed:", processed.has(request)); // true

// Choose Map over Object when keys are dynamic, non-string values are needed,
// or frequent additions/removals and direct iteration are central.
// Choose Set when uniqueness and fast membership checks are the main goals.
// WeakMap/WeakSet are useful for object-associated metadata that should not
// keep otherwise unreachable objects alive; they cannot be enumerated.

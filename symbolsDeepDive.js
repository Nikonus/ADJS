"use strict";

// Symbols are primitive values that provide unique property keys.
// They help libraries attach metadata without colliding with string keys.

// 1. Every Symbol() call creates a distinct value.
const firstId = Symbol("id");
const secondId = Symbol("id");

console.log("Same description, same symbol?", firstId === secondId); // false

// 2. Symbols prevent accidental property-name collisions.
const internalId = Symbol("internalId");
const user = {
    name: "Aarav",
    [internalId]: 101,
};

console.log("User name:", user.name);
console.log("Internal ID:", user[internalId]);

// Symbol-keyed properties are skipped by common string-key enumeration.
console.log("Object.keys:", Object.keys(user)); // ["name"]
console.log("JSON:", JSON.stringify(user)); // {"name":"Aarav"}

// They are not hidden or private: reflection can still discover them.
console.log("Symbol keys:", Object.getOwnPropertySymbols(user));
console.log("All own keys:", Reflect.ownKeys(user));

// 3. Symbols can be shared across modules in one runtime.
const sharedKeyA = Symbol.for("app.cache");
const sharedKeyB = Symbol.for("app.cache");

console.log("Registry symbols match:", sharedKeyA === sharedKeyB); // true
console.log("Registry key:", Symbol.keyFor(sharedKeyA)); // "app.cache"

// Symbol() is local and is not registered.
console.log("Local symbol registry key:", Symbol.keyFor(firstId)); // undefined

// 4. Well-known symbols customize built-in language operations.
// Symbol.toPrimitive controls conversion of an object to a primitive.
const money = {
    amount: 250,
    currency: "INR",

    [Symbol.toPrimitive](hint) {
        if (hint === "string") {
            return this.currency + " " + this.amount;
        }

        if (hint === "number") {
            return this.amount;
        }

        return this.amount + " " + this.currency;
    },
};

console.log("String conversion:", String(money)); // "INR 250"
console.log("Numeric conversion:", Number(money)); // 250
console.log("Default conversion:", money + "!"); // "250 INR!"

// 5. Object spread copies enumerable symbol properties too.
const copiedUser = { ...user };
console.log("Spread keeps symbol metadata:", copiedUser[internalId]); // 101

// Key takeaways:
// - Symbol descriptions are labels, not identities.
// - Symbol-keyed properties reduce accidental naming collisions.
// - Symbols are discoverable; they do not provide true privacy.
// - Symbol.for() uses a runtime-wide registry.
// - Well-known symbols let objects customize language behavior.

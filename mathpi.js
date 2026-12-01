"use strict";

// OBJECT PROPERTY DESCRIPTORS AND ENUMERATION

// No external dependency is needed for this example.
const nick = {
    name: "Nikhil",
    age: 22,
    address: "India",
    isAvailable: true,
    orderChai() {
        return "Chai ordered";
    }
};

// Inspect the metadata attached to an own property.
console.log(Object.getOwnPropertyDescriptor(nick, "name"));

// Property descriptors control value updates, enumeration and redefinition.
// This example is intentionally separate so the original object stays mutable.
const lockedProfile = { name: "Nikhil" };
Object.defineProperty(lockedProfile, "name", {
    writable: false,
    configurable: false,
    enumerable: true,
    value: "Nikhil Dubey"
});

// lockedProfile.name = "Another name"; // Fails in strict mode.

for (const [key, value] of Object.entries(nick)) {
    if (typeof value !== "function") {
        console.log(`${key}: ${value}`);
    }
}

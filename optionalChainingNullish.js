"use strict";

// Optional chaining safely stops a property-access chain when the value
// immediately to its left is null or undefined.
const account = { profile: { name: "Aarav", contact: null } };

console.log("Name:", account.profile?.name);
console.log("City:", account.profile?.address?.city);
console.log("Phone:", account.profile?.contact?.phone);

// It also supports optional method calls and indexed access.
const formatter = { format(value) { return value.toUpperCase(); } };
console.log("Formatted:", formatter.format?.("javascript"));
console.log("Missing method:", formatter.print?.());
console.log("Out-of-range item:", ["first", "second"]?.[5]);

// ?? falls back only for null or undefined; || also replaces 0, false, and "".
const retryLimit = 0;
const enabled = false;
const label = "";
console.log("Retry limit:", retryLimit ?? 3);
console.log("Enabled:", enabled ?? true);
console.log("Label:", label ?? "Untitled");
console.log("Retry limit with OR:", retryLimit || 3);

// ??= assigns only when the current value is nullish.
const settings = { timeout: null, retries: 0 };
settings.timeout ??= 5000;
settings.retries ??= 3;
console.log("Settings:", settings);

// Optional chaining cannot be an assignment target and does not make an
// undeclared root identifier safe. Invalid examples:
// account.profile?.name = "New name";
// undeclaredVariable?.value;
// const invalid = null || undefined ?? "fallback";

// Use ?. for expected absence, ?? for nullish defaults, and || when every
// falsy value should trigger the fallback.

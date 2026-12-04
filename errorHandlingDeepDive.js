"use strict";

// 1. Catch synchronous failures at the boundary where they can be handled.
function parseAge(input) {
    const age = Number(input);

    if (!Number.isInteger(age) || age < 0) {
        throw new TypeError("Age must be a non-negative integer.");
    }

    return age;
}

try {
    console.log("Parsed age:", parseAge("24"));
    console.log("Invalid age:", parseAge("twenty"));
} catch (error) {
    console.error("Input error:", error.message);
}

// 2. finally runs whether the try block succeeds or throws.
// Use it for cleanup; avoid returning or throwing from finally because that
// can override the result or error from try/catch.
function readResource(shouldFail) {
    let resourceOpen = false;

    try {
        resourceOpen = true;
        if (shouldFail) throw new Error("Resource operation failed.");
        return "Resource read successfully.";
    } finally {
        if (resourceOpen) console.log("Resource cleanup completed.");
    }
}

try {
    console.log(readResource(false));
    console.log(readResource(true));
} catch (error) {
    console.error("Operation error:", error.message);
}

// 3. Custom errors make failures easier for callers to classify.
class ValidationError extends Error {
    constructor(message, options) {
        super(message, options);
        this.name = "ValidationError";
    }
}

function createUser(email) {
    if (!email.includes("@")) {
        throw new ValidationError("A valid email address is required.");
    }

    return { email };
}

try {
    createUser("not-an-email");
} catch (error) {
    if (error instanceof ValidationError) {
        console.error("Validation failed:", error.message);
    } else {
        throw error;
    }
}

// 4. Preserve the original failure with Error cause when adding context.
function loadConfiguration() {
    try {
        throw new Error("File not found.");
    } catch (cause) {
        throw new Error("Unable to load application configuration.", { cause });
    }
}

try {
    loadConfiguration();
} catch (error) {
    console.error("Configuration error:", error.message);
    console.error("Original cause:", error.cause?.message);
}

// 5. Handle rejected promises with await + try/catch.
async function fetchProfile() {
    try {
        await Promise.reject(new Error("Network unavailable."));
    } catch (error) {
        console.error("Request failed:", error.message);
        return null;
    }
}

fetchProfile().then((profile) => {
    console.log("Profile result:", profile);
});

// Practical rules:
// - Throw Error objects, not strings.
// - Catch only when you can recover, add context, or report meaningfully.
// - Always handle rejected promises; try/catch around an un-awaited promise
//   does not catch its later rejection.
// - Keep error messages useful, but do not expose secrets or credentials.

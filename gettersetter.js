"use strict";

// GETTERS AND SETTERS WITH A CONSTRUCTOR FUNCTION

function User(name, email, password) {
    this.name = name;

    // Define accessors before assigning so these assignments invoke setters.
    Object.defineProperties(this, {
        email: {
            enumerable: true,
            configurable: true,
            get() {
                return this._email;
            },
            set(value) {
                if (typeof value !== "string" || !value.includes("@")) {
                    throw new TypeError("A valid email address is required");
                }
                this._email = value.trim().toLowerCase();
            }
        },
        password: {
            enumerable: false,
            configurable: true,
            get() {
                // Demonstration only: never expose real passwords through getters.
                return this._password ? "********" : undefined;
            },
            set(value) {
                if (typeof value !== "string" || value.length < 8) {
                    throw new TypeError("Password must contain at least 8 characters");
                }
                this._password = value;
            }
        }
    });

    this.email = email;
    this.password = password;
}

const nick = new User("Nick", "NICK@example.com", "learning123");
console.log(nick.email);    // nick@example.com
console.log(nick.password); // ********

// OBJECT-LITERAL GETTER AND SETTER
// Use a distinct name: declaring const user here would conflict with the
// constructor function identifier in the same module scope.
const userProfile = {
    _displayName: "Nikhil",

    get displayName() {
        return this._displayName;
    },

    set displayName(value) {
        if (typeof value !== "string" || value.trim() === "") {
            throw new TypeError("Display name must be a non-empty string");
        }
        this._displayName = value.trim();
    }
};

console.log(userProfile.displayName);
userProfile.displayName = "Nikhil Dubey";
console.log(userProfile.displayName);

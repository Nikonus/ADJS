"use strict";

// STATIC METHODS AND INHERITANCE

class User {
    constructor(username) {
        this.username = username;
    }

    logMe() {
        console.log(`Username: ${this.username}`);
    }

    // Static methods belong to the class constructor, not its instances.
    static createId() {
        return `USER-${Math.random().toString(36).slice(2, 10).toUpperCase()}`;
    }
}

const nikhil = new User("Nikhil");
nikhil.logMe();

console.log(User.createId()); // Correct: call static method on the class.

// nikhil.createId(); // TypeError: static methods are not instance methods.

class Teacher extends User {
    constructor(username, subject) {
        super(username);
        this.subject = subject;
    }
}

const teacher = new Teacher("Savita", "Science");
teacher.logMe();

// Static methods are inherited by subclasses.
console.log(Teacher.createId());

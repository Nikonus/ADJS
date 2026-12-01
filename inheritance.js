"use strict";

// INHERITANCE: a Teacher is a specialized User.

class User {
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }

    logMe() {
        console.log(`Username: ${this.name}`);
    }
}

class Teacher extends User {
    constructor(name, email, subject, courses = []) {
        super(name, email);
        this.subject = subject;
        this.courses = [...courses];
    }

    addCourse(newCourse) {
        if (typeof newCourse !== "string" || newCourse.trim() === "") {
            throw new TypeError("Course name must be a non-empty string");
        }

        this.courses.push(newCourse);
        console.log(`${newCourse} added for ${this.name}`);
    }
}

const nikhil = new Teacher(
    "Nikhil",
    "nikhil@example.com",
    "Mathematics",
    ["maths101", "maths102"]
);

console.log(nikhil);
nikhil.logMe(); // Inherited from User.
nikhil.addCourse("maths103");
console.log(nikhil.courses);

"use strict";

// EDUCATIONAL POLYFILLS
// These implementations cover common behavior and edge cases. They are not
// complete replacements for the ECMAScript specification.

// 1. MAP: preserve sparse-array holes and callback arguments.
if (!Array.prototype.myMap) {
    Object.defineProperty(Array.prototype, "myMap", {
        configurable: true,
        writable: true,
        value: function (callback, thisArg) {
            if (this == null) throw new TypeError("myMap called on null or undefined");
            if (typeof callback !== "function") throw new TypeError("callback must be a function");

            const array = Object(this);
            const length = Math.min(Math.max(Number(array.length) || 0, 0), Number.MAX_SAFE_INTEGER);
            const result = new Array(length);

            for (let index = 0; index < length; index++) {
                if (index in array) {
                    result[index] = callback.call(thisArg, array[index], index, array);
                }
            }

            return result;
        }
    });
}

// 2. FILTER: only existing indexes are visited; selected values are compacted.
if (!Array.prototype.myFilter) {
    Object.defineProperty(Array.prototype, "myFilter", {
        configurable: true,
        writable: true,
        value: function (callback, thisArg) {
            if (this == null) throw new TypeError("myFilter called on null or undefined");
            if (typeof callback !== "function") throw new TypeError("callback must be a function");

            const array = Object(this);
            const length = Math.min(Math.max(Number(array.length) || 0, 0), Number.MAX_SAFE_INTEGER);
            const result = [];

            for (let index = 0; index < length; index++) {
                if (index in array && callback.call(thisArg, array[index], index, array)) {
                    result.push(array[index]);
                }
            }

            return result;
        }
    });
}

// 3. REDUCE: supports omitted initialValue, sparse arrays and empty arrays.
if (!Array.prototype.myReduce) {
    Object.defineProperty(Array.prototype, "myReduce", {
        configurable: true,
        writable: true,
        value: function (callback, initialValue) {
            if (this == null) throw new TypeError("myReduce called on null or undefined");
            if (typeof callback !== "function") throw new TypeError("callback must be a function");

            const array = Object(this);
            const length = Math.min(Math.max(Number(array.length) || 0, 0), Number.MAX_SAFE_INTEGER);
            const hasInitialValue = arguments.length > 1;
            let index = 0;
            let accumulator;

            if (hasInitialValue) {
                accumulator = initialValue;
            } else {
                while (index < length && !(index in array)) index++;
                if (index >= length) throw new TypeError("Reduce of empty array with no initial value");
                accumulator = array[index++];
            }

            for (; index < length; index++) {
                if (index in array) {
                    accumulator = callback(accumulator, array[index], index, array);
                }
            }

            return accumulator;
        }
    });
}

// 4. BIND: basic educational implementation.
// Note: this version does not implement constructor behavior or name/length
// metadata. Native Function.prototype.bind is more complete.
if (!Function.prototype.myBind) {
    Object.defineProperty(Function.prototype, "myBind", {
        configurable: true,
        writable: true,
        value: function (thisArg, ...boundArgs) {
            if (typeof this !== "function") throw new TypeError("myBind target must be callable");
            const target = this;

            return function (...callArgs) {
                return target.apply(thisArg, [...boundArgs, ...callArgs]);
            };
        }
    });
}

// 5. BASIC EXAMPLES
const numbers = [1, 2, 3];
console.log(numbers.myMap((number) => number * 2)); // [2, 4, 6]
console.log(numbers.myFilter((number) => number > 1)); // [2, 3]
console.log(numbers.myReduce((sum, number) => sum + number, 0)); // 6
console.log([, 2, , 4].myMap((value) => value * 2)); // [empty, 4, empty, 8]
console.log([, 2, , 4].myReduce((sum, value) => sum + value)); // 6

const user = { name: "Nikhil" };
function introduce(city) {
    return `${this.name} lives in ${city}`;
}
const introduceNikhil = introduce.myBind(user, "Jabalpur");
console.log(introduceNikhil()); // Nikhil lives in Jabalpur

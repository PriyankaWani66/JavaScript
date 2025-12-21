"use strict"; // Enables strict mode → JS uses stricter, newer rules and catches more errors

// alert(3+3) // This works in the browser (because of window/alert),
// but NOT in Node.js, since Node doesn't have alert by default.

// Semicolons (;) are not mandatory in JavaScript because of ASI (automatic semicolon insertion)
// The most important thins is code readability
console.log(3+3) 
console.log("Priyanka")


let name = "Priyanka"
let age = 18
let loggedIn = false

/*
JavaScript Data Types:
Primitive Types:

number
Stores numeric values (integers + decimals)
Safe integer range: −(2⁵³ − 1) to +(2⁵³ − 1)
Example: let age = 23

bigint
Used for very large integers beyond number limit
Example: let big = 123456789012345678901234567890n

string
Text values
Can use " ", ' ', or ` `
Example: let name = "Priyanka"

boolean
Logical values → true / false

null
Intentional empty value
Means “nothing / intentionally empty”
Example: let state = null

undefined
Variable is declared but no value assigned
Example: let state;

symbol
Used to create unique identifiers
Example: let id = Symbol("123")


Non-Primitive:

object
Stores collections of data
Example:
let user = {
  name: "Priyanka",
  age: 24
};
*/

console.log(typeof "Priyanka")
console.log(typeof age)
console.log(typeof null) //output => object (this is a JavaScript bug but accepted behavior)
console.log(typeof undefined) //outptut => undefined
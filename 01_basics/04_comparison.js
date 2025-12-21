console.log(2 > 1) //true
console.log(2 >= 1) //true
console.log(2 < 1) //false
console.log(2 == 1) //false
console.log(2 != 1) //true

console.log("2" > 1) //true
console.log("02" > 1) //true

console.log(null > 0) //false
console.log(null == 0) //false
console.log(null >= 0) //true

console.log(undefined > 0) //false
console.log(undefined == 0) //false
console.log(undefined < 0) //false

/*
1. Normal number comparisons:
>, <, >=, <= work as expected with numbers.
JS compares numeric values directly.

2. String vs Number (like "2" > 1):
When you compare a string with a number using <, >, <=, >=:
JavaScript converts the string to a number first.
"2" > 1 → 2 > 1 → true
"02" > 1 → 2 > 1 → true
So for relational operators (>, <, >=, <=):
String → converted to number (if possible)

3. The weird one: null in comparisons
Key rules:
For <, >, <=, >=
→ null is converted to 0 (as a number)
For ==
→ null is only equal to null or undefined, nothing else.
So:
null > 0    // false  → 0 > 0  → false
null == 0   // false  → null only == null or undefined
null >= 0   // true   → checked as !(null < 0)
            // null < 0 → 0 < 0 → false
            // so !(false) = true

4. undefined in Comparisons (even trickier)
For <, >, <=, >=, undefined → becomes NaN
Any comparison with NaN is always false
undefined > 0   // false
undefined < 0   // false
undefined >= 0  // false
undefined <= 0  // false

For ==
undefined is only equal to: undefined or null
undefined == 0      // false
undefined == null   // true
*/


/*
=== (Strict Equality):
No type conversion
Compares value + type
Examples:
"2" === 2        // false
null === 0       // false
undefined === 0  // false
undefined === undefined // true

Best Practice:
Always prefer === and !== unless you very clearly understand coercion.
*/
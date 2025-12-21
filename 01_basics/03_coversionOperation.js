let score = "33abc"
let score1 = null
let score2 = undefined
let bool1 = true
let bool2 = false

//both methods could be used
console.log(typeof score)
console.log(typeof(score1))
console.log(typeof(score2))

//conversion to type Number. 
let valueNumber = Number(score) 
console.log(typeof(valueNumber)) //output = number
console.log(valueNumber)  //output = NaN
/*
Number("33abc") tries to convert it to a number but fails, so the result is:
NaN (Not-a-Number)
But the type of NaN is still "number" in JavaScript.
*/

let valueNumber1 = Number(score1) 
console.log(typeof(valueNumber1)) //output = number
console.log(valueNumber1)  //output = 0
/*
Number(null) converts null to 0.
*/

let valueNumber2 = Number(score2) 
console.log(typeof(valueNumber2)) //output = number
console.log(valueNumber2)  //output = NaN
/*
Number(undefined) is NaN .
*/

let boolValue1 = Number(bool1)
let boolValue2 = Number(bool2)
console.log(boolValue1) //output = 1
console.log(boolValue2) //output = 0
/* 
true converts to 1 (number)
false converts to 0 (number)
*/

//conversion to boolean
let isLoggedIn = 1

let booleanIsLoggedIn = Boolean(isLoggedIn)
console.log(booleanIsLoggedIn)

/*
input => output in Boolean
1 => true
0 => false
"" => false
"Priyanka" => true
*/


/*
Type Conversion in JavaScript
Convert to Number
Number(value)

Convert to String
String(value)

Convert to Boolean
Boolean(value)
*/


// ********************************** OPERATIONS ***************************************

let value = 3
let negValue = -value
console.log(negValue)

console.log(2+2)
console.log(2-2)
console.log(2*2)
console.log(2**3) //power
console.log(2%2) //remainder
console.log(2/2) //division

let str1 = "Hello"
let str2 = " Priyanka"
let str3 = str1 + str2
console.log(str3)

console.log("1" + 2) //12
console.log(1 + "2") //12
console.log("1" + 2 + 2) //122
console.log(1 + 2 + "2") //32
//If a string appears first, rest goes as string concat.
//If numbers are first, they get added until a string shows up.

console.log(true) //true
console.log(+true) // 1
/*
+true works, but it’s not very readable. Not a good practice
+true   // 1
+false  // 0
This is the same as: (Good practice)
Number(true);  // 1
Number(false); // 0
*/

let gameCounter = 100
gameCounter++
console.log(gameCounter) //prints 101
++gameCounter
console.log(gameCounter) //prints 102
/*
Post-Increment: x++
Meaning: Use the value first, then increase it.
Value increases after the current line executes
Common in loops and counters
Example:
let x = 5;
console.log(x++); // prints 5
console.log(x);   // now 6

Pre-Increment: ++x
Meaning: Increase the value first, then use it.
Value increases before the current line executes
Example:
let y = 5;
console.log(++y); // prints 6
console.log(y);   // still 6
*/
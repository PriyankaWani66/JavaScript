//Two types of data types:

//1. Primitive Datatypes: 7 types(all of them are call by value)
//String, Number, Boolean, null, undefined, Symbol. BigInt

//Number
const score = 100
const scoreVal = 100.3

//Boolean
const isLoggedIn = false

//null
const outsideTemp = null //completely empty

//undefined
let userEmail

//Symbol: Symbol() creates a unique primitive value.
//Even if two Symbols have the same description, they are still different:
const id = Symbol('123')
const anotherId = Symbol('123')
console.log(id === anotherId) //false

//BigInt
const big1 = 123456789012345678901234567890n; 

//2. Non Primitive / Refernce datatypes: Array, Objects, Functions

//arrays
const heroes = ["shaktiman" , "naagraj" , "doga"]

//objects
let myObj = {
    name: "Priyanka" ,
    email: "priyankawani6697@gmail.com"
}

//funcions
const myFunction = function(){
    console.log("Hello world")
}

/*
All non-primitive types are objects.
typeof a function returns "function" (special object type).
typeof {}        // "object"
typeof []        // "object"
typeof null      // "object"   (special historical bug)
typeof function(){}   // "function"
*/


//Note: JavaScript is a dynamically typed and loosely typed language — variables don’t have fixed types and can change type during execution.

//*******************************************************************
/*
stack and heap memory in JS:
two types of memory:
1) Stack Memory:
Used for Primitive data types
String, Number, Boolean, Null, Undefined, Symbol, BigInt
Stores value directly
When assigned to another variable → a copy is created
Changing one does not affect the other

2) Heap Memory:
Used for Non-Primitive (Reference) data types
Object, Array, Function
Stores reference (address) to the actual value in heap
When assigned to another variable → reference is copied
Both variables point to same memory location
Changing one affects the other
*/

// Example 1: Primitive → Stack
// Changing anotherName does NOT affect myYoutubeName
let myYoutubeName = "Priyanka Wani Channel";
let anotherName = myYoutubeName;   // copy is created
anotherName = "chai aur code";     // only the copy changes
console.log(anotherName);   // "chai aur code"
console.log(myYoutubeName); // "Priyanka Wani Channel"


// Example 2: Non-Primitive → Heap (Reference)
// Both variables point to the SAME object in heap
let userOne = {
  email: "user@google.com",
  upi: "1234@upi"
};

let userTwo = userOne;  // reference copied

userTwo.email = "user2@gmail.com";

console.log(userOne.email); // "user2@gmail.com"
console.log(userTwo.email); // "user2@gmail.com"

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
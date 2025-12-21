const accountId = 144553
let accountEmail = "hitesh@google.com"
var accountPassword = "12345"
accountCity = "Jaipur"
let accountState;

// accountId = 2 // not allowed


accountEmail = "hc@hc.com"
accountPassword = "21212121"
accountCity = "Bengaluru"

console.log(accountId);

/*
Prefer not to use var
because of issue in block scope and functional scope
*/


console.table([accountId, accountEmail, accountPassword, accountCity, accountState])

/*
variables:
Variables store values in memory so we can reuse them in code.
We declare variables using const, let, or var (older).
const → cannot be reassigned (you can’t give it a new value).
Important: if const is an object/array, you can still change its inside values (mutate), but you can’t reassign the whole object.
let → can be reassigned (value can be changed later).
var → old style, function-scoped; avoid using it in modern JS unless required.

Output / printing:
console.log() is used to print output in the browser console / terminal, not directly on the screen UI.
console.table([{ id, email }]) prints data in a table format.
You can also do: console.table([id, email]) but it will show as a simple list; objects look nicer.
*/
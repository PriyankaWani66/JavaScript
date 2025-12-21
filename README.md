A .js file is treated as source code.

Earlier, JavaScript code was usually written inside index.html using the <script> tag.
Browsers have a JavaScript engine that interprets and executes JavaScript code.
When the browser loads an HTML file, it reads the linked or embedded JavaScript and executes it according to JavaScript syntax rules.

In recent days, JavaScript code is usually written in separate .js files instead of directly inside HTML.
These .js files are then linked to the browser through the HTML file using the <script> tag.
This separation makes the code cleaner, reusable, and easier to maintain.


Where is JavaScript used?

Frontend (Web)
Used in browsers to make web pages interactive
Examples: buttons, forms, UI updates
Frameworks: React, Angular, Vue

Backend (Server-side)
Used to build servers and APIs using Node.js
Handles database, authentication, business logic

Mobile Applications
Used to build cross-platform mobile apps
Frameworks: React Native, Expo, Ionic
One codebase → Android + iOS

Desktop Applications
Used to build desktop apps
Tools: Electron, Tauri
Examples: VS Code, Slack

Game Development
Used for browser-based games
HTML Canvas, Three.js

IoT / Embedded Systems
Used in devices and hardware control
Example: sensors, LEDs

AI / ML / Automation
Used for browser ML (TensorFlow.js), bots, scripts


How to install Node.js
Step 1: Download Node.js
Go to https://nodejs.org
Download the LTS (Long Term Support) version

Step 2: Install
Run the installer
Keep all options default
Click Next → Install
(Node.js installer also installs npm automatically)

To check the Node.js version, run the following command in the terminal:
node -v

====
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

=====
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

Important Notes
typeof null → "object" (this is a JavaScript bug but accepted behavior)
typeof undefined → **"undefined"

=======


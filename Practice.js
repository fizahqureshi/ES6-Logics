// Arrow functions
// 1- shorter syntax for writing functions also makes code cleaner and easier to read.
const add = (a, b) => a + b;
console.log(add(2, 3)); 

// 2- arrow function do not have their own arguments object , they rely on rest parameters instead also reduce boilerplate code
const show = (...args) => console.log(args);

// 3- arrow functions return a value without using return
const square = x => x * x;
console.log(square(4)); 
// 4- arrow function do not have their own this they inherit from their surrounding scope, useful for callbacks where regular function change this.
function Person() {
  this.age = 0;

  setInterval(() => {
    this.age++;  
  }, 1000);
}
// 5- arrow functions cannot be used as constructors and will throw an error if used with new keyword.
const User = () => {};
// new User()  Error
// 6- Great for Array Methods, Arrow functions simplify .map, .filter, .reduce. also Short, clean callbacks.
const doubled = [1,2,3].map(n => n * 2);
console.log(doubled);
// 7- Returning Objects, Objects require parentheses around {}.To avoid confusion with block syntax.
const getUser = () => ({ name: "Ali", age: 25 });
// 8- Default Parameters, Arrow functions support default values. also Avoid undefined inputs.
const greet = (name = "Guest") => `Hello, ${name}`;
console.log(greet());
// 9- Conditional Arrow Functions, Arrow function logic using ternary operators.. and Compact conditional code.
const check = age => age >= 18 ? "Adult" : "Minor";

// 10- Multiline Arrow Functions, Use {} and return for multi line logic. For more complex statements.
const calc = (a, b) => {
  const sum = a + b;
  return sum * 2;
};
// 11- Currying with Arrow Functions, Function returning another function..Used in functional programming.

const multiply = a => b => a * b;
console.log(multiply(2)(3));

// 12- Lexical this in Classes, Arrow methods inside classes retain this.Avoid binding issues.

class App {
  click = () => console.log(this);
}
// 13- Great for Functional Programming, Arrow functions are compact for FP concepts.Helps with composition, mapping, reducing.
const increment = x => x + 1;
// 14- Using in Promises, Arrow functions clean up then() chains.also More readable asynchronous code.
fetch(url)
  .then(res => res.json())
  .then(data => console.log(data));
// 15- Avoiding bind(this), No more function().bind(this). Arrow handles it automatically.
const app = {
  name: "Test",
  show: () => console.log(this.name) // inherits this
};
// 16- Arrow Function Returning Another Arrow Function, Nested arrow functions.Compact functional chain.

const addThree = a => b => c => a + b + c;

// 17- Arrow Functions with Template Literals, Using backticks inside arrow functions.Cleaner strings with variables.

const welcome = name => `Welcome, ${name}!`;
console.log(welcome("Sara"));


// Rest Parameters

// 1- Collecting Unlimited Arguments into a Single Array,  Rest parameter gathers all remaining arguments into a single array. So you don’t need to know how many parameters will be passed.
function sum(...nums) {
  return nums.reduce((a, b) => a + b, 0);
}
console.log(sum(1,2,3,4)); 

// 2- Mixing Normal Parameters with Rest, You can define fixed parameters before the rest parameter.Useful when some values are mandatory.
function greet(greeting, ...names) {
  console.log(greeting, names);
}
greet("Hello", "ayan", "zaviyaar");
// 3- Replacing the arguments Object, arguments is old and not an actual array. Rest parameter gives a real array.

function demo(...args) {
  console.log(Array.isArray(args)); // true
}
demo(1,2,3);
// 4- Handling Optional Arguments Easily, Rest helps when you don’t know how many optional parameters will appear.Cleaner alternative to checking parameter existence.
function buildUrl(base, ...params) {
  console.log(base + "/" + params.join("/"));
}
buildUrl("api", "users", "101");

// 5- Creating Variadic Functions, Functions that accept infinite arguments.Useful for sum, avg, log merging, etc.
function multiply(...nums) {
  return nums.reduce((a,b)=>a*b,1);
}
// 6- Passing Rest to Another Function Using Spread, Rest collects  Spread expands.Helps forward parameters easily.
function one(...args) {
  two(...args);
}
function two(a,b,c) {
  console.log(a,b,c);
}
one(1,2,3);
// 7-Function Overloading Simulation, JS lacks function overloading, but rest helps mimic it.Handle multiple calling styles.
function area(...args) {
  if (args.length === 1) return Math.PI * args[0] ** 2; 
  if (args.length === 2) return args[0] * args[1];      
}

// 8- Creating a Logger Utility, Log any number of values.Helps debugging.
function log(...items) {
  console.log(...items);
}
log("A",1,true);
// 9- Destructuring with Rest Inside Arrays, Gather remaining elements. Helps split arrays cleanly.
const [first, ...rest] = [10,20,30,40];
console.log(rest); 
// 10- Enforcing Minimum Arguments, Mandatory + rest is perfect for validation.Ensures required inputs exist.
function calc(a, b, ...rest) {
  if (a===undefined || b===undefined) throw "Need at least 2 numbers";
}
// 11- Convert CSV-like Inputs into Arrays, Pass comma-separated values and capture them. Useful for flexible inputs.
function csv(...values) {
  return values;
}
csv("A","B","C");

// 12- Merging Multiple Arrays, Accept many arrays and merge them.Useful for dynamic lists.

function mergeArrays(...arrs) {
  return [].concat(...arrs);
}

// 13- Rest in Arrow Functions, Arrow functions also support rest. Short and powerful.
const Add = (...n) => n.reduce((a,b)=>a+b,0);

//14- Filtering Inputs Dynamically, Rest lets you process variable-length filters.You can apply dynamic criteria.

function filterNumbers(type, ...nums) {
  return type === "even" ? nums.filter(n=>n%2===0) : nums.filter(n=>n%2!==0);
}

// 15- Creating Flexible Config Functions, Accept config + dynamic options. Useful in libraries.
function createUser(name, ...roles) {
  return { name, roles };
}

// 16- Grouping Function Arguments by Type, Loop through rest and categorize. Helpful for generic utilities.

function sortTypes(...items) {
  return {
    strings: items.filter(i=>typeof i === "string"),
    numbers: items.filter(i=>typeof i === "number")
  };
}


//  Default Parameters
// 1- Basic Default Parameter, Assigns a default value if nothing is passed. Prevents undefined errors.
function greet(name = "Guest") {
  console.log(`Hello, ${name}`);
}
greet(); 

// 2- Default Parameter with Provided Value, Default used only when argument is undefined. You can still pass actual values.
function multiply(a = 2, b = 3) {
  console.log(a * b);
}
multiply(5); 

// 3- Default Parameter Works Only for Undefined, Not Null, null does NOT trigger default. Important during null-checking.
function show(x = 10) {
  console.log(x);
}
show(null);

// 4- Default Parameters Can Be Functions, You can set a function as the default. Powerful for callbacks.
function run(task = () => console.log("Default Task")) {
  task();
}
run(); 

// 5- Default Parameter as Expression, Calculated default values. Useful for dynamic defaults.
function calc(a, b = a * 2) {
  console.log(b);
}


// 6- Using Other Parameters in Default, Later parameters can depend on earlier ones. Smart parameter linking.
function area(w, h = w) {
  console.log(w * h);
}
area(4);

// 7- Default Values as Objects, Default parameter can be an object. Useful for config functions.
function createUser(options = { name: "Guest", role: "User" }) {
  console.log(options);
}

// 8- Default Values as Arrays, Use array as default. Saves condition checks.
function printList(items = []) {
  console.log(items);
}

 // 9- Avoiding Undefined Errors, Default helps avoid runtime errors. Useful in large applications.
function connect(url = "localhost") {
  console.log("Connecting to:", url);
}

// 10- Default Parameters with Rest, Combine both features. Flexible function input.

function log(prefix = "Info", ...msgs) {
  console.log(prefix, msgs);
}

// 11- Undefined Explicitly Triggers Defaults, Passing undefined = default used. Useful when skipping values.
function test(a = 1) {
  console.log(a);
}
test(undefined); 

// 12- Default Parameter with Destructuring, Use defaults when destructuring. Handles missing fields safely.
function show({name = "Unknown"} = {}) {
  console.log(name);
}
show(); 

// 13- Default for Optional Boolean Flags, Default parameters good for toggles. No need for if-statements.

function toggle(isOn = false) {
  console.log(isOn);
}

// 14- Default Parameter Checks in Validation, You can set fallback values. Prevent invalid data.

function save(data = "empty") {
  console.log("Saved:", data);
}

//15- Default Values for API-like Functions, Useful for optional inputs. Cleaner function signature.

function fetchData(page = 1, limit = 10) {
  console.log(page, limit);
}

//16. Default Parameters with Template Literals, Use default strings dynamically. Encourage readable output.
function welcome(msg = "Welcome to our site!") {
  console.log(msg);
}

//17- Default Parameter with Class Methods, Works inside classes too.
class Person {
  say(name = "User") {
    console.log("Hello", name);
  }
}

// 18- Default Parameter to Prevent NaN, Fallback numbers help calculations. Prevents invalid results.
function add(a = 0, b = 0) {
  console.log(a + b);
}

//19- Default Parameter with Generator Functions, Defaults also work in generators. Helps control iteration.
function* counter(start = 0) {
  yield start;
}

//20. Default Parameter for Error Handling, Provide default error message. Cleaner error functions.

function error(message = "Unknown Error") {
  console.log("Error:", message);
}


//  Promises
// 1- Promise Basic Structure, A Promise represents an asynchronous action. Helps avoid callback hell.
const z = new Promise((resolve, reject) => {
  resolve("Success");
});

// 2- Using .then() for Success, .then() runs when Promise resolves. To access the successful result.
p.then(result => console.log(result));

// 3- Using .catch() for Errors, .catch() handles rejection. Prevents crashing and handles failures clearly.
p.catch(error => console.log(error));

// 4- Using .finally() for Cleanup, Runs always (success or error). Useful for closing loaders, connections, etc.
p.finally(() => console.log("Done"));

// 5- Chaining Promises .then() returns another Promise. Helps write sequential async operations.
firstTask()
  .then(result => secondTask(result))
  .then(final => console.log(final));

// 6- Returning Values in Then, Returning anything wraps it into a Promise. Makes chaining clean.
Promise.resolve(10)
  .then(n => n * 2) 
  .then(console.log);

// 7- Error Handling Across Chain, Single .catch() can catch errors from entire chain. Easier debugging.

task1()
  .then(task2)
  .then(task3)
  .catch(err => console.log("Error:", err));

// 8- Creating Rejected Promises, You can force a rejection. Useful for validations.
Promise.reject("Invalid").catch(console.log);

// 9- Promise.resolve() for Immediate Values, Creates a resolved Promise instantly. Useful for testing or mocks.
Promise.resolve("Hi").then(console.log);

// 10- Promise.all() waits for all Promises. Runs operations in parallel.
Promise.all([task1(), task2()]).then(console.log);

// 11- Promise.allSettled(), returns results even if some fail. Prevents failure of entire group.
Promise.allSettled([p1, p2]).then(console.log);

// 12- Promise.race(), Resolves/rejects with whichever Promise finishes first. Used for timeout logic.
Promise.race([slow(), fast()]).then(console.log);

// 13- Promise.any(), Resolves with the first successful Promise. Useful when any successful result is okay.
Promise.any([fail1(), success1()]).then(console.log);

// 14- Promises Inside Functions, You can return Promises from functions. Helps create reusable async APIs.
function getData() {
  return new Promise(resolve => resolve("Data"));
}

// 15- Promises vs Callback, Promises flatten nested callbacks.Avoids callback hell.
task1()
  .then(task2)
  .then(task3);

//  Async/Await Logics

// 1. async keyword, Marks a function as asynchronous.Allows using await inside it.
async function fetchData() {}

//2. await keyword, Pauses execution until a Promise resolves. Makes async code look like normal synchronous code.

let Data = await fetch(url);

// 3. Async functions return a Promise, Regardless of return value. So callers can use .then() or await.
async function test() {
  return 5;
}


// 4. Handling Promises without .then() . Cleaner, readable code.

let json = await response.json();

//5. Error handling with try/catch
try {
  let data = await fetch(url);
} catch (err) {
  console.log(err);
}

//6. await only works inside async functions
// Error if used outside async

//7. Parallel Promises using Promise.all(). Faster execution.

let [u, p] = await Promise.all([getUser(), getPosts()]);

//8. Sequential execution with await. Runs in series, not parallel.

await step1();
await step2();

// 9. Delays using async/await
const wait = ms => new Promise(r => setTimeout(r, ms));
await wait(1000);

// 10. Returning multiple awaited values
return { user: await u(), post: await p() };

// 11. async arrow functions
const getData = async () => await fetch(url);

// 12. Combining fetch + async/await
let data = await (await fetch(url)).json();

// 13. Using await inside loops
for (let id of ids) {
  let user = await getUser(id);
}

// 14. Avoiding callback hell, Async/await replaces nested callbacks.

let data1 = await getData();

//15. Handling rejected Promises
try {} catch(e) {}

//16. finally block
finally {
  console.log("Done");
}

//17. Throwing errors manually
throw new Error("Failed");

//18. Async recursion
async function count(n) {
  if (n === 0) return;
  await wait(1000);
  return count(n-1);
}

//19. Top-level await (ES2022)
let data2 = await fetch(url);

//20. Mixing async/await + Promises. Flexibility.

await Promise.resolve("done");


//  Higher-Order Functions

// 1- Functions as First-Class Citizens, Functions can be stored in variables, passed around. HOFs become possible.
const greet = () => console.log("Hello");

// 2. A function can accept another function, HOF receives a function. For reusability and customization.
function repeat(fn) {
  fn();
}

//3. A function can return another function, HOF produces new functions. Allows function factories, currying.
function makeAdder(a) {
  return b => a + b;
}

// 4. map() is a Higher-Order Function, It takes a callback.

[1,2,3].map(n => n*2);

// 5. filter() is a Higher-Order Function, It filters based on a callback.
[1,2,3].filter(n => n > 1);

// 6. reduce() is a HOF, It reduces a list into a single value using a callback.

[1,2,3].reduce((a,b) => a + b);

// 7. forEach() is a HOF, Iterate over items with a callback.
[1,2,3].forEach(n => console.log(n));

// 8. Function Composition, Combining two functions into one. Reusable chains.
const compose = (f, g) => x => f(g(x));

//9. Currying, Breaking function into multiple one-argument functions.Reusability and flexibility.
const curryAdd = a => b => a + b;

// 10. Callback Functions, Functions passed into another function. To run later or conditionally.
setTimeout(() => console.log("Done"), 1000);

// 11. Higher-Order Functions in Event Handling
button.addEventListener("click", () => console.log("Clicked"));

//12. Custom Higher-Order Wrapper, Wrap a function with extra behavior.
function withLogging(fn) {
  return () => {
    console.log("Start");
    fn();
    console.log("End");
  };
}

// 13. HOF for Permission Checking
const withAuth = fn => role => {
  if (role === "admin") fn();
};

//14. Memoization (HOF performance improvement), Caching function results.
const memo = fn => {
  const cache = {};
  return x => cache[x] || (cache[x] = fn(x));
};

//15. Debounce (HOF used in search boxes), Reduces unnecessary repeated calls.
const debounce = (fn, delay) => {
  let timer;
  return () => {
    clearTimeout(timer);
    timer = setTimeout(fn, delay);
  };
};

//16. Throttle (HOF for limiting calls)
const throttle = (fn, limit) => {
  let waiting = false;
  return () => {
    if (!waiting) {
      fn();
      waiting = true;
      setTimeout(() => waiting = false, limit);
    }
  };
};

//17. Higher-Order Functions for Validation
const validator = rule => value => rule(value);

//18. Transformation HOF
const transform = (arr, fn) => arr.map(fn);

//19. Pipeline HOF
// Apply multiple functions in order.
const pipeline = (...fns) => x => fns.reduce((v, fn) => fn(v), x);

function pipeline(...fns) {
  return x => fns.reduce((v, fn) => fn(v), x);
}

//20. Custom find() HOF
const findUser = (arr, fn) => arr.find(fn);



//  Deep copy and shallow copy logics

// 1-  Objects & Arrays are Stored by Reference, When you assign an object to a new variable, JavaScript copies the reference, not the object itself.also modifying one will affect the other.

const objA = { x: 10 };
const objB = objA;   
obj2.x = 20;
console.log(objA.x); 

//2. Primitive Types Copy by Value, Not Reference, Numbers, strings, booleans, null, undefined are copied fully.

let x = 5;
let y = x; 
//Primitive copying always acts like a deep copy.

//3. Shallow Copy Copies Only One Level, A shallow copy duplicates the top level, but inner nested objects still share references.
const obj1 = { a: 1, b: { c: 2 } };
const obj2 = { ...obj1 };  // shallow
//Nested values still point to same objects risk of unexpected changes.

//4. Spread Operator Creates Shallow Copy , Spread operator copies properties but does not clone nested objects.
const copy2 = { ...obj };
//People mistakenly think it's deep it's not.

//5. Object.assign() Also Creates Shallow Copy, Works exactly like spread for shallow copies.
const copy1 = Object.assign({}, obj);
//6. Array.slice() Creates a Shallow Copy of Array
const arr2 = arr1.slice();
//Nested objects/arrays remain linked.


//7. Array Spread Creates Shallow Copy
const arr3 = [...arr1];
//only 1st level is copied.

//8. Nested Objects in Shallow Copies Share Reference
Example
const a = { x: { y: 1 } };
const b = { ...a };
b.x.y = 99;
console.log(a.x.y); 
//Shows the danger of shallow copy.

//9. Deep Copy Recursively Clones Every Level Full duplication completely independent structure.
const deep = JSON.parse(JSON.stringify(obj));

//10. JSON Deep Clone Has Limitations
// Cannot copy:
// functions
// dates
// undefined
// maps/sets
// circular references

// JSON.stringify() cannot handle these types.

// 11. Structured Clone (Deep Copy Modern Method), A browser & Node-supported method that deeply clones most data types.
const deepStructured = structuredClone(obj);
//Safe, modern, handles circular objects.

//12. Manual Recursive Deep Copy To understand how deep copying works.
function deepClone(obj) {
  if (typeof obj !== "object" || obj === null) return obj;
  const result = Array.isArray(obj) ? [] : {};
  for (let key in obj) {
    result[key] = deepClone(obj[key]); 
  }
  return result;
}
// 13. Deep Copy with Libraries Like Lodash
const clone = _.cloneDeep(obj);
//Reliable, handles edge cases.



//    Array logics

// 1- Arrays in ES6 are Iterable (Support for for...of), Arrays became official ES6 iterables, meaning they work with for...of, spread, and other iteration utilities. Provides cleaner, index-free looping and easy expansion/spreading.

const arr = [10, 20, 30];
for (const value of arr) {
  console.log(value);
}
// Where used? Pagination lists, menu rendering, looping data collections.

// 2. Array.from() Converts Iterables & Array-like to Real Array, Converts strings, NodeLists, Sets, Maps, or arguments into real arrays.Real arrays give full access to array methods (map, filter, reduce).

const chars = Array.from("HELLO");

// 3. Array.of() Creates Arrays Without Constructor Confusion, Array(5) creates empty slots; Array.of(5) creates [5]. Predictable behavior for array creation.
console.log(Array(3));     
console.log(Array.of(3)); 
// where Creating static arrays for default selections or configs.

// 4. Spread Operator Creates Clean Copies of Arrays,  ... spreads the elements and avoids reference copying. Prevents mutation bugs.
const original = [1,2,3];
const copy = [...original];
// Preventing unwanted changes in Redux, React state, functions.

// 5. Destructuring Arrays to Extract Values, ES6 lets you pull values directly into variables. Cleaner than accessing individual indexes.
const [firstVal, secondVal] = [10, 20];
//Getting top 2 scores, first & last item, coordinates.

//6. Rest Operator Allows Variable-Length Extraction, After extracting fixed items, rest captures all remaining values. Useful for separating headers from data.
const [head, ...body] = ["Title", "line1", "line2"];

//7. map() Creates a Transformed Array Without Mutation, Loops through array, returns new transformed array. Pure functional programming, non-destructive.

const Doubled = [1,2,3].map(n => n * 2);

//8. filter() Creates a New Array of Matching Items, Runs condition for each item  returns only items that pass. Pure filtering without changing original array.
const adults = users.filter(u => u.age >= 18);

// 9. reduce() Condenses Array into a Single Value, Accumulates values into one result. Flexible calculation system.
const total = cart.reduce((sum, item) => sum + item.price, 0);

// 10. some() Tests if ANY Element Matches Condition,  Returns true if at least one element satisfies condition. Useful for validations.
const hasErrors = fields.some(f => f.value === "");

//11. every() Confirms All Elements Match Condition, Returns true only when all items satisfy the rule. Used for full verification.
const isValid = passwords.every(p => p.length >= 8);

//12.  find() Retrieves First Matching Value,  More convenient than filter() when only one item is needed. Stops early → faster.

const user = users.find(u => u.id === 101);

//13. findIndex() Retrieves Position of First Matching Element, Returns index, not value. Good for array modifications.

const index = items.findIndex(i => i.name === "Apple");

// 14.  includes() Simplifies Search (Better than indexOf), Checks if array contains a specific value. Cleaner & readable.

fruits.includes("Mango");

//15. forEach() Executes Side Effects without Creating Array, Runs function on each item, but doesn’t return anything. For logging, UI updates, or mutating external state.
arr.forEach(a => console.log(a));

//16. flat() Removes Nested Array Levels, Converts nested arrays into single-level. Helps with deeply nested data.

const flatArr = [1, [2, [3]]].flat(2);

// 17. Logic: flatMap() = map() + flat(),  Transforms each element and then flattens one level. Perfect for inserting expanded items.

[1,2,3].flatMap(n => [n, n * 2]);

//18.  fill() Populates Arrays with Default Values,  Fills array positions with a static value. Initializes arrays quickly.

const grid = new Array(5).fill(0);

// 19. sort() with Compare Function Gives True Numeral Sorting.
numbers.sort((a,b) => a - b);



//     object logics

// 1- Object Literal Enhancements (Shorthand Properties), If variable name and key name are same, ES6 allows shorthand. Removes redundancy and makes object creation clean.

const name1 = "Ali";
const age2 = 25;

const user1 = { name, age };
// while Creating API request objects, React props, configs.

//2. Shorthand Method Definitions,  ES6 allows writing methods without function keyword. Shorter, cleaner syntax.

const user2 = {
  greet() {
    console.log("Hello");
  }
};

// Use-case, Clean object-based modules, classes, service objects.

//3. Computed Property Names, Dynamically create object keys using variables. Useful when key names come from user input or logic.

const key1 = "status";
const obj3 = {
  [key]: "Active"
};


// 4. Destructuring Objects, Extract keys into variables directly. Avoid repetitive obj.name, obj.age.

const user3 = { name: "Sameer", age: 30 };
const { name, age } = user3;

//5.  Nested Object Destructuring, Extract values from deep nesting. Highly useful in structured data like JSON APIs.

const user4 = {
  profile: { firstName: "rohan", lastName: "Shah" }
};

const { profile: { firstName, lastName } } = user4;

//6. Default Values in Destructuring, Provide fallback values when key is missing. Prevents undefined errors.

const user5 = {};
const { role = "Guest" } = user5;

//7.  Rest Properties to Collect Remaining Keys, Gather remaining object keys into another object. Useful when you want important keys separately.

const { id, ...info } = { id:1, name:"Ahmed",age:25 };

//8.  Spread Operator for Object Copy, Creates a shallow copy of an object. Avoids mutation issues.

const copy4 = { ...original };


//9. Spread Operator for Merging Objects,  Merge multiple objects easily. Replaces Object.assign().

const merged = { ...obj1, ...obj2 };

// 10. Object.freeze() to Prevent Mutation, Makes object read-only.  Protects configuration or constant objects.

const config = Object.freeze({ api: "/data" });

// 11. Object.seal() to Prevent Adding/Removing Keys, Allows editing existing keys but prevents new keys. Ensures object structure remains same.

const user6 = Object.seal({ name:"Ayan" });

// 12. Object.assign() for Copy & Merge, ES6 method used before spread operator existed. Used for cloning, avoiding shared references.

const copy5 = Object.assign({}, user);

// 13. Logic: Object.keys(), Object.values(), Object.entries(), Path to convert objects into arrays easily. Helps for looping, rendering, data transformations.

Object.keys(obj);    
Object.values(obj);
Object.entries(obj); 

// 14. Using for...in to Loop Over Object Keys, ES6 supports looping through enumerable keys. Classic way to inspect object fields.

for (const key in user) {
  console.log(key, user[key]);
}

//15.  Creating Objects with Prototypes (Object.create),  Create object with specific prototype. Useful for inheritance without classes.

const proto = { greet(){ console.log("Hi") } };
const obj = Object.create(proto);

// 16.  Optional Chaining for Safe Property Access,  Prevents “Cannot read property of undefined” errors.  Safely access nested values.

console.log(user?.address?.street);

// 17.  Nullish Coalescing Operator (??),  Provides default only when value is null or undefined.  More accurate than ||.

const username = input ?? "Guest";

// 18.  Short-Circuit Object Updates With && and ||,  Condition-based object changes. Clean, expressive logic.

isAdmin && (user.role = "Admin");

// 19.  JSON.parse and JSON.stringify for Deep Copy,  Converts object → string → new object. Easiest deep copy method (BUT loses functions/date).

const deepCopy = JSON.parse(JSON.stringify(obj));

// 20.  Using Functions as Object Methods With "this" Binding,  Methods use this referencing parent object. Allows object-level behavior.

const car = {
  brand: "BMW",
  details() {
    console.log(this.brand);
  }
};
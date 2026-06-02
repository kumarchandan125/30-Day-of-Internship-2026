# JavaScript Functions - Complete A to Z Guide 🚀

> A comprehensive guide to JavaScript Functions from Beginner to Advanced.

---

# Table of Contents

1. Introduction to Functions
2. Why Functions are Important
3. Function Syntax
4. Function Declaration
5. Function Expression
6. Anonymous Functions
7. Arrow Functions
8. Parameters and Arguments
9. Return Statement
10. Default Parameters
11. Rest Parameters
12. Spread Operator with Functions
13. Callback Functions
14. Higher-Order Functions
15. First-Class Functions
16. Immediately Invoked Function Expression (IIFE)
17. Scope in Functions
18. Closures
19. Lexical Environment
20. Recursive Functions
21. Pure vs Impure Functions
22. Function Methods (call, apply, bind)
23. this Keyword in Functions
24. Generator Functions
25. Async Functions
26. Function Currying
27. Function Composition
28. Memoization
29. Debouncing
30. Throttling
31. Common Interview Questions
32. Best Practices
33. Summary

---

# 1. Introduction to Functions

A function is a reusable block of code designed to perform a specific task.

Instead of writing the same code multiple times, we create a function and call it whenever needed.

```javascript
function greet() {
    console.log("Hello World");
}
```

---

# 2. Why Functions are Important

Functions help:

* Reuse code
* Reduce duplication
* Improve readability
* Improve maintainability
* Break large programs into smaller modules

Example:

```javascript
function add(a, b) {
    return a + b;
}

console.log(add(10, 20));
```

---

# 3. Function Syntax

```javascript
function functionName(parameters) {
    // code
    return value;
}
```

Components:

| Part         | Description   |
| ------------ | ------------- |
| function     | Keyword       |
| functionName | Function name |
| parameters   | Input values  |
| return       | Output value  |

---

# 4. Function Declaration

Also called Function Statement.

```javascript
function sayHello() {
    console.log("Hello");
}
```

Calling Function:

```javascript
sayHello();
```

### Hoisting

Function declarations are hoisted.

```javascript
greet();

function greet() {
    console.log("Hello");
}
```

Works successfully.

---

# 5. Function Expression

A function stored inside a variable.

```javascript
const greet = function() {
    console.log("Hello");
};
```

Not hoisted like function declarations.

```javascript
greet();

const greet = function() {};
```

Error ❌

---

# 6. Anonymous Functions

Functions without a name.

```javascript
const greet = function() {
    console.log("Hello");
};
```

Used in:

* Callbacks
* Event handlers
* Function expressions

---

# 7. Arrow Functions

Introduced in ES6.

```javascript
const greet = () => {
    console.log("Hello");
};
```

Single-line:

```javascript
const add = (a, b) => a + b;
```

Advantages:

* Short syntax
* No own this
* Great for callbacks

---

# 8. Parameters and Arguments

Parameters:

```javascript
function greet(name) {
    console.log(name);
}
```

Arguments:

```javascript
greet("John");
```

name → Parameter

"John" → Argument

---

# 9. Return Statement

Returns a value from function.

```javascript
function add(a, b) {
    return a + b;
}
```

```javascript
let result = add(5, 10);
console.log(result);
```

Output:

```javascript
15
```

---

# 10. Default Parameters

```javascript
function greet(name = "Guest") {
    console.log(name);
}
```

```javascript
greet();
```

Output:

```javascript
Guest
```

---

# 11. Rest Parameters

Collects multiple values.

```javascript
function sum(...numbers) {
    console.log(numbers);
}
```

```javascript
sum(1,2,3,4,5);
```

Output:

```javascript
[1,2,3,4,5]
```

---

# 12. Spread Operator with Functions

```javascript
const nums = [10, 20, 30];

console.log(Math.max(...nums));
```

Output:

```javascript
30
```

---

# 13. Callback Functions

A function passed into another function.

```javascript
function greet(name, callback) {
    console.log("Hello " + name);
    callback();
}

function done() {
    console.log("Completed");
}

greet("John", done);
```

---

# 14. Higher-Order Functions

Functions that:

* Take functions as arguments
* Return functions

Example:

```javascript
function operate(fn, a, b) {
    return fn(a, b);
}
```

---

# 15. First-Class Functions

JavaScript treats functions as values.

```javascript
const sayHello = function() {};
```

Can:

* Store in variables
* Pass as arguments
* Return from functions

---

# 16. IIFE (Immediately Invoked Function Expression)

Runs immediately after creation.

```javascript
(function() {
    console.log("Executed");
})();
```

Arrow version:

```javascript
(() => {
    console.log("Executed");
})();
```

---

# 17. Scope in Functions

## Global Scope

```javascript
let x = 10;
```

## Function Scope

```javascript
function test() {
    let y = 20;
}
```

y is not accessible outside.

---

# 18. Closures

A closure remembers variables from its outer scope.

```javascript
function outer() {
    let count = 0;

    return function() {
        count++;
        console.log(count);
    };
}

const increment = outer();

increment();
increment();
```

Output:

```javascript
1
2
```

---

# 19. Lexical Environment

Functions access variables based on where they are written, not where they are called.

```javascript
let name = "John";

function show() {
    console.log(name);
}
```

---

# 20. Recursive Functions

Function calling itself.

```javascript
function factorial(n) {
    if(n === 1) return 1;

    return n * factorial(n - 1);
}
```

```javascript
console.log(factorial(5));
```

Output:

```javascript
120
```

---

# 21. Pure vs Impure Functions

## Pure Function

```javascript
function add(a, b) {
    return a + b;
}
```

Same input → Same output

---

## Impure Function

```javascript
let count = 0;

function increment() {
    count++;
}
```

Depends on external state.

---

# 22. call(), apply(), bind()

## call()

```javascript
person.greet.call(user);
```

---

## apply()

```javascript
person.greet.apply(user, ["John"]);
```

---

## bind()

```javascript
const newFunc = person.greet.bind(user);
```

Returns a new function.

---

# 23. this Keyword

Regular function:

```javascript
const user = {
    name: "John",
    greet() {
        console.log(this.name);
    }
};
```

Arrow function:

```javascript
const user = {
    name: "John",
    greet: () => {
        console.log(this.name);
    }
};
```

Arrow functions don't have their own this.

---

# 24. Generator Functions

Generate values one at a time.

```javascript
function* numbers() {
    yield 1;
    yield 2;
    yield 3;
}
```

```javascript
const gen = numbers();

console.log(gen.next());
```

---

# 25. Async Functions

```javascript
async function getData() {
    return "Hello";
}
```

Using await:

```javascript
async function fetchData() {
    const data = await apiCall();
}
```

---

# 26. Function Currying

Converting:

```javascript
f(a,b,c)
```

Into:

```javascript
f(a)(b)(c)
```

Example:

```javascript
const multiply = a => b => c => a*b*c;

console.log(multiply(2)(3)(4));
```

Output:

```javascript
24
```

---

# 27. Function Composition

Combining functions.

```javascript
const double = x => x * 2;
const square = x => x * x;

const result = square(double(5));
```

Output:

```javascript
100
```

---

# 28. Memoization

Stores previous results.

```javascript
function memoizedAdd() {
    const cache = {};

    return function(num) {
        if(cache[num]) return cache[num];

        cache[num] = num + 10;
        return cache[num];
    };
}
```

Used for performance optimization.

---

# 29. Debouncing

Delays function execution until user stops triggering events.

Common Uses:

* Search bars
* Auto-save
* API requests

```javascript
function debounce(fn, delay) {
    let timer;

    return function() {
        clearTimeout(timer);

        timer = setTimeout(() => {
            fn();
        }, delay);
    };
}
```

---

# 30. Throttling

Limits execution frequency.

Example:

* Scroll events
* Resize events

```javascript
function throttle(fn, delay) {
    let last = 0;

    return function() {
        const now = Date.now();

        if(now - last >= delay) {
            last = now;
            fn();
        }
    };
}
```

---

# 31. Common Interview Questions

### Difference between Function Declaration and Expression?

| Declaration | Expression        |
| ----------- | ----------------- |
| Hoisted     | Not fully hoisted |
| Named       | Can be anonymous  |

---

### What is Closure?

A function that remembers variables from outer scope even after outer function finishes execution.

---

### What is Callback Function?

A function passed as an argument to another function.

---

### What is Higher-Order Function?

A function that accepts or returns another function.

---

### Difference Between call, apply and bind?

| Method | Executes Immediately | Arguments        |
| ------ | -------------------- | ---------------- |
| call   | Yes                  | Separate         |
| apply  | Yes                  | Array            |
| bind   | No                   | Returns Function |

---

# 32. Best Practices

✅ Use meaningful function names

✅ Keep functions small

✅ Prefer pure functions

✅ Avoid global variables

✅ Use arrow functions when appropriate

✅ Use default parameters

✅ Write reusable functions

✅ Follow Single Responsibility Principle

---

# 33. Summary

JavaScript functions are one of the most important concepts in the language.

You learned:

* Function Declaration
* Function Expression
* Arrow Functions
* Parameters & Return
* Scope
* Closures
* Callback Functions
* Higher-Order Functions
* IIFE
* this Keyword
* call, apply, bind
* Async Functions
* Generators
* Currying
* Memoization
* Debouncing
* Throttling

Mastering functions means mastering JavaScript itself.

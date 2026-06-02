//basic function
function greet() {
  console.log("Hello World");
}
//greet();

//function to add

function add(a, b) {
  return a + b;
}

console.log(add(3, 4));

//arrow function
const greenTea = () => {
  console.log("Green Tea is preparing");
};

greenTea();

//default parameter

function greet(name = "Guest") {
  console.log(name);
}

greet();

//rest parameter
function sum(...numbers) {
  console.log(numbers);
}

sum(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);

//spread operator with function

const nums = [10, 20, 30, 40];

console.log(Math.max(...nums));

const number = [10, 20, 30, 40, 50];

console.log(Math.max(...number));







function greeting(name,callback){
  console.log("Hello" + name)
  callback();
}

function done(){
  console.log("completed")
}

greet("chandan",done)




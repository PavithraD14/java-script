console.log("hello world");

//variable creation using var
var username = "John";
console.log(username);

//variable creation using let
let companyName = "Entri";
console.log(companyName);

//variable creation using const
const role = "admin";
console.log(role);

//nature of variables
//var is a global scope 
var day = 1;
var day = 2;
console.log(day);


//let is a block scoped
let age = 25;
age = 30;
console.log(age);

//const is a block scoped
const nationality = "Indian";
// nationality = "USA";
console.log(nationality);

//Interview question
//hoisting 
console.log(course);
var course = "FSD"

console.log(tax);  //error
let tax = 3;

console.log(Laptop);//error
const Laptop = "Macbook Pro";

//because  var is global scope,let and const are block scoped
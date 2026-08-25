// ==========================================
// 1. JAVASCRIPT DATA TYPES
// ==========================================

// String
const name = "Sonali";

// Number
const age = 25;

// Boolean
const isActive = true;

// Undefined
let salary;

// Null
const address = null;

// BigInt
const largeNumber = 12345678901234567890n;

// Symbol
const userId = Symbol("userId");

console.log(name, typeof name);
console.log(age, typeof age);
console.log(isActive, typeof isActive);
console.log(salary, typeof salary);
console.log(address, typeof address);
console.log(largeNumber, typeof largeNumber);
console.log(userId, typeof userId);


// ==========================================
// 2. var, let and const
// ==========================================

// var → can be redeclared and reassigned
var company = "ABC";
company = "XYZ";

// let → can be reassigned but not redeclared
let employee = "Sonali";
employee = "Rahul";

// const → cannot be reassigned
const employeeId = 101;

console.log(company);
console.log(employee);
console.log(employeeId);


// ==========================================
// 3. BLOCK SCOPE
// ==========================================

// let and const are block-scoped

{
    let firstName = "Sonali";
    const age = 25;

    console.log(firstName);
    console.log(age);
}

// Cannot access firstName or age here
// console.log(firstName);


// ==========================================
// 4. FUNCTION SCOPE
// ==========================================

// var is function-scoped

function employeeDetails() {

    var employeeName = "Sonali";
    var employeeSalary = 50000;

    console.log(employeeName);
    console.log(employeeSalary);
}

employeeDetails();

// Cannot access employeeName here
// console.log(employeeName);


// ==========================================
// 5. HOISTING
// ==========================================
// Hoisting means JavaScript processes declarations before executing the code.

// 1. var
console.log(name1); // undefined
var name1 = "Sonali";

// 2. let
// console.log(age1); // ReferenceError
let age1 = 25;

// 3. const
// console.log(city1); // ReferenceError
const city1 = "Pune";

// 4. Function
greet1(); // Hello

function greet1() {
    console.log("Hello");
}

// Remember:
// var      → undefined
// let/const → ReferenceError
// function → works before declaration


// ==========================================
// 6. typeof
// ==========================================

console.log(typeof "Hello");
console.log(typeof 100);
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof null);
console.log(typeof 100n);


// ==========================================
// 7. REASSIGNMENT
// ==========================================

let count = 10;

count = 20;

console.log(count);


// const cannot be reassigned
const country = "India";

// country = "USA";   // Error


// ==========================================
// 8. BIGINT
// ==========================================

const accountNumber = 12345678901234567890n;

console.log(accountNumber);
console.log(typeof accountNumber);
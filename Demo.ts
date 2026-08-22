console.log(
  "================================================================================",
);
console.log(
  "======>Below is the example of variable declaration in TypeScript: <========",
);
console.log(
  "================================================================================",
);
let employeeId: number = 101;
let employeeName: string = "John Doe";
let age: number = 30;
let isPermanent: boolean = true;

let skills: string[] = ["JavaScript", "TypeScript", "React"];

let salaryHistory: number[] = [50000, 55000, 60000];

age = 31; // This is valid since age is declared with let

const product = {
  id: 1,
  name: "Laptop",
  price: 70000,
  status2: false,
};
const { name: name2, price, status2 } = product; // Destructuring assignment

console.log(name2 + " " + price + " " + status2); // Output: Laptop 70000 false

// Below is the example of spread operator and rest parameters in TypeScript.
console.log(
  "================================================================================",
);
console.log(
  "============> Spread operator and rest parameters in TypeScript: <=============",
);
console.log(
  "================================================================================",
);

const frontEnd = ["HTML", "CSS", "JavaScript"];
const backEnd = ["Node.js", "Express", "MongoDB"];
const skill = [...frontEnd, ...backEnd]; // Spread operator to combine arrays
console.log(skill); // Output: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "MongoDB"]

// Below is the function to calculate the total of given prices using rest parameters and reduce method.
console.log(
  "================================================================================",
);
console.log(
  "========> Function to calculate total using rest parameters and reduce method: <=========",
);
console.log(
  "================================================================================",
);

function calculateTotal(...prices: number[]): number {
  return prices.reduce((total, price) => total + price, 0);
}

console.log(
  "calculateTotal(100, 200, 300):",
  calculateTotal(100, 200, 300, 400),
); // Output: 600

// Below is the function to calculate the price after applying a discount. The discount parameter has a default value of 10%.
console.log(
  "================================================================================",
);
console.log(
  "========> Function to calculate price after discount with default parameter: <=========",
);
console.log(
  "================================================================================",
);

function calculatePrice(price: number, discount: number = 10): number {
  return price - (price * discount) / 100;
}

console.log("calculatePrice(1000):", calculatePrice(1000));
console.log("calculatePrice(1000, 20):", calculatePrice(1000, 20));

// Difference between function declaration and function expression in TypeScript:
// Function Declaration: A function declaration defines a named function and is hoisted, meaning it can be called before it is defined in the code.
// Function Expression: A function expression defines a function as part of an expression and is not hoisted, meaning it cannot be called before it is defined in the code.
console.log(
  "================================================================================",
);
console.log(
  "========> Function Declaration vs Function Expression in TypeScript: <=========",
);
console.log(
  "================================================================================",
);

function add(a: number, b: number): number {
  return a + b;
}
const add2 = (a: number, b: number): number => a + b;

console.log("add(5, 10):", add(5, 10)); // Output: 15
console.log("add2(5, 10):", add2(5, 10)); // Output: 15

// Below is the example of optional properties in TypeScript. The address property is optional, and the city property inside address is also optional.

console.log(
  "==========================================================================",
);
console.log(
  "============> Example of optional properties in TypeScript: <=============",
);
console.log(
  "=============================================================================",
);

type Customer = {
  name: string;

  address?: {
    city?: string;
  };
};

const customer: Customer = {
  name: "Alice",
  address: {
    city: "New York",
  },
};

console.log(customer.address?.city); // Output: New York

// Below is the example of class in TypeScript. The Employee class implements the EmployeeContract interface and provides an implementation for the calculateSalary method.
// Or we can say its a constructor function which is used to create an object of the class and also we can say its a blueprint of the object.
console.log(
  "================================================================================",
);
console.log(
  "========> Example of class in TypeScript with the use of constructor:<==========",
);
console.log(
  "================================================================================",
);

import EmployeeContract from "./NestedEx";
class Employee implements EmployeeContract {
  constructor(
    public id: number,
    public name: string,
    private Salary: number,
  ) {}
  calculateSalary(): number {
    return this.Salary;
  }
  display(): void {
    console.log(`${this.id} ${this.name}`);
  }
}
const emp = new Employee(1, "John Doe", 50000);
emp.display();
console.log(`Calculated Salary : ${emp.calculateSalary()}`); // Output: 50000
export default Employee;

console.log(
  "================================================================================",
);
console.log("========> Q: prime number check <=========");
console.log("========> Q: Function to check if a number is prime <=========");
console.log(
  "================================================================================",
);

function isPrime(num: number) {
  if (num === 1) return false;
  if (num === 2) return true;
  if (num % 2 === 0) return false;

  const sqrtNum = Math.sqrt(num);
  for (let i = 3; i <= sqrtNum; i += 2) {
    if (num % i === 0) {
      return false;
    }
  }
  return true;
}
console.log("Check if 11 is prime:", isPrime(11));
console.log("Check if 15 is prime:", isPrime(15));
console.log("Check if 2 is prime:", isPrime(2));
console.log("Check if 1 is prime:", isPrime(1));

// Function to check if a number is a strong number
// factorial of each digit and sum of factorials should be equal to the number itself.
// firstly i have to make a function of factorial and then i will mamke the fnction to check the number is strong or not.
console.log(
  "=================================================================================",
);
console.log(
  "============> Function to check if a number is a strong number: <=============",
);
console.log(
  "=================================================================================",
);

function factorial(n: number) {
  let fact = 1;
  for (let i = 1; i <= n; i++) {
    fact = fact * i;
  }
  return fact;
}

// main function to check if a number is strong or not.
function isStrongNumber(num: number) {
  if (num <= 0) {
    return false;
  }
  let sum = 0;
  let temp = num;

  // Extract digits and add their factorials
  while (temp > 0) {
    let digit = temp % 10;
    sum += factorial(digit);
    temp = Math.floor(temp / 10);
  }

  // Check if the sum matches the original number
  return sum === num;
}

console.log("Is 145 a strong number?", isStrongNumber(145)); // true
console.log("Is 123 a strong number?", isStrongNumber(123)); // false
console.log("Is 1 a strong number?", isStrongNumber(1)); // true
console.log("Is 2 a strong number?", isStrongNumber(2)); // true

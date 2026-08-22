// Below is the example of interface in TypeScript. The EmployeeContract interface defines the structure of an employee object, including an id, name, and a method to calculate salary.

console.log(
  "================================================================================",
);
console.log("============> Example of interface in TypeScript: <=============");
console.log(
  "================================================================================",
);

interface EmployeeContract {
  id: number;

  name: string;
  calculateSalary(): number;
}
export default EmployeeContract;

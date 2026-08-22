import Employee from "./Demo";

export class Developer extends Employee {
  constructor(
    id: number,
    name: string,
    salary: number,
    public technology: string,
  ) {
    super(id, name, salary);
  }
  code(): void {
    console.log(`${this.name} works on ${this.technology}`);
  }
}

const developer = new Developer(2, "Jane Smith", 60000, "TypeScript");
developer.code();

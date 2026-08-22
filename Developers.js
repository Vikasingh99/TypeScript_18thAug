import Employee from "./Demo";
export class Developer extends Employee {
    technology;
    constructor(id, name, salary, technology) {
        super(id, name, salary);
        this.technology = technology;
    }
    code() {
        console.log(`${this.name} works on ${this.technology}`);
    }
}
const developer = new Developer(2, "Jane Smith", 60000, "TypeScript");
developer.code();

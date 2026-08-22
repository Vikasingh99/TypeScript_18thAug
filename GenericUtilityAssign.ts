// Assignment 1: Generic utility function
export function getFirstItem<T>(items: T[]): T | undefined {
  return items[0];
}

// Assignment 2: Generic Storage Class
export class DataStorage<T> {
  private items: T[] = [];

  addItem(item: T): void {
    this.items.push(item);
  }

  removeItem(item: T): void {
    const index = this.items.indexOf(item);
    if (index !== -1) {
      this.items.splice(index, 1);
    }
  }

  getItems(): T[] {
    return [...this.items];
  }
}

// Assignment 3: Generic Repository
export interface Identifiable {
  id: number;
}

export class Repository<T extends Identifiable> {
  private items: T[] = [];

  add(item: T): void {
    this.items.push(item);
  }

  findById(id: number): T | undefined {
    return this.items.find((i) => i.id === id);
  }

  findAll(): T[] {
    return [...this.items];
  }

  removeById(id: number): void {
    const idx = this.items.findIndex((i) => i.id === id);
    if (idx !== -1) this.items.splice(idx, 1);
  }
}

// Example usage / runner
function runExamples(): void {
  console.log("--- Assignment 1 ---");
  console.log(getFirstItem<number>([10, 20, 30]));
  console.log(getFirstItem<string>(["Java", "TypeScript", "React"]));

  console.log("--- Assignment 2 ---");
  const numberStorage = new DataStorage<number>();
  numberStorage.addItem(10);
  numberStorage.addItem(20);
  numberStorage.addItem(30);
  console.log(numberStorage.getItems());

  const languageStorage = new DataStorage<string>();
  languageStorage.addItem("Java");
  languageStorage.addItem("TypeScript");
  console.log(languageStorage.getItems());

  console.log("--- Assignment 3 ---");
  interface Employee {
    id: number;
    name: string;
    department: string;
    salary: number;
  }

  const employeeRepo = new Repository<Employee>();
  employeeRepo.add({ id: 101, name: "Amit", department: "IT", salary: 60000 });
  employeeRepo.add({ id: 102, name: "Rahul", department: "HR", salary: 50000 });

  console.log(employeeRepo.findById(101));
  console.log(employeeRepo.findAll());
  employeeRepo.removeById(102);
  console.log(employeeRepo.findAll());

  interface Product {
    id: number;
    name: string;
    price: number;
    category: string;
  }

  const productRepo = new Repository<Product>();
  productRepo.add({
    id: 1,
    name: "Laptop",
    price: 1200,
    category: "Electronics",
  });
  productRepo.add({
    id: 2,
    name: "Phone",
    price: 800,
    category: "Electronics",
  });
  console.log(productRepo.findAll());
}

runExamples();

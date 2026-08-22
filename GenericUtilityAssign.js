// Assignment 1: Generic utility function
export function getFirstItem(items) {
    return items[0];
}
// Assignment 2: Generic Storage Class
export class DataStorage {
    items = [];
    addItem(item) {
        this.items.push(item);
    }
    removeItem(item) {
        const index = this.items.indexOf(item);
        if (index !== -1) {
            this.items.splice(index, 1);
        }
    }
    getItems() {
        return [...this.items];
    }
}
export class Repository {
    items = [];
    add(item) {
        this.items.push(item);
    }
    findById(id) {
        return this.items.find((i) => i.id === id);
    }
    findAll() {
        return [...this.items];
    }
    removeById(id) {
        const idx = this.items.findIndex((i) => i.id === id);
        if (idx !== -1)
            this.items.splice(idx, 1);
    }
}
// Example usage / runner
function runExamples() {
    console.log('--- Assignment 1 ---');
    console.log(getFirstItem([10, 20, 30]));
    console.log(getFirstItem(['Java', 'TypeScript', 'React']));
    console.log('--- Assignment 2 ---');
    const numberStorage = new DataStorage();
    numberStorage.addItem(10);
    numberStorage.addItem(20);
    numberStorage.addItem(30);
    console.log(numberStorage.getItems());
    const languageStorage = new DataStorage();
    languageStorage.addItem('Java');
    languageStorage.addItem('TypeScript');
    console.log(languageStorage.getItems());
    console.log('--- Assignment 3 ---');
    const employeeRepo = new Repository();
    employeeRepo.add({ id: 101, name: 'Amit', department: 'IT', salary: 60000 });
    employeeRepo.add({ id: 102, name: 'Rahul', department: 'HR', salary: 50000 });
    console.log(employeeRepo.findById(101));
    console.log(employeeRepo.findAll());
    employeeRepo.removeById(102);
    console.log(employeeRepo.findAll());
    const productRepo = new Repository();
    productRepo.add({ id: 1, name: 'Laptop', price: 1200, category: 'Electronics' });
    productRepo.add({ id: 2, name: 'Phone', price: 800, category: 'Electronics' });
    console.log(productRepo.findAll());
}
runExamples();

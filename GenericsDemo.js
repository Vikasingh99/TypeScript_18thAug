"use strict";
class Repository {
    items = [];
    add(item) {
        this.items.push(item);
    }
    findById(id) {
        return this.items.find((item) => item.id === id);
    }
    findAll() {
        return [...this.items];
    }
}
// T can be any type that extends the Identifiable interface, which means it must have an id property of type number. This allows us to create a repository for any type of object that has an id, such as Product in this case.
const productRepository = new Repository();
console.log(productRepository.findAll()); // Output: []
productRepository.add({ id: 1, name: "Laptop", price: 1000 });
productRepository.add({ id: 2, name: "Phone", price: 500 });
console.log(productRepository.findAll()); // Output: [{ id: 1, name: "Laptop", price: 1000 }, { id: 2, name: "Phone", price: 500 }]
const product = productRepository.findById(1);
console.log(product); // Output: { id: 1, name: "Laptop", price: 1000 }
const nonExistentProduct = productRepository.findById(3);
console.log(nonExistentProduct); // Output: undefined

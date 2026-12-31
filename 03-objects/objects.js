// Create an object named shop containing its name, owner, city, and whether it is currently open. Use suitable data types.
const shop = {
    name : "Dev General Store",
    Owner : "Dev Thapa",
    City : "Dehradun",
    isOpen : true
};

// Create a product object with name, price, and stock. Print each property separately using dot notation.
const product = {
    name : "Dairy Milk Chocolate",
    Price : 50,
    stock : 200
};

console.log(product.name);
console.log(product.Price);
console.log(product.stock);

// Using the product object from Q5, add a category property and print the updated object
product.category = "Packed food";
console.log(product.category);

// Update the product's price to 75 and stock to 40. Print both updated values.
product.Price = 75;
product.stock = 40;
console.log(product.Price);
console.log(product.stock);

// Delete the category property from the product object. Check whether it still exists using the in operator.
delete product.category;
console.log("category" in product);

// Create a customer object with name, phone, and balance. Store the property name "balance" in a variable and use bracket notation to print its value.
const customer = {
    name : "Rahul",
    phone : "9897544110",
    balance : 2000
};
console.log(customer["name"]);
console.log(customer["phone"]);
console.log(customer["balance"]);

//Create a customer object for a shop with name, phone, totalPurchase, and amountPaid. Calculate the remaining amount and store it as a new property named amountDue. Print the complete object.
const Customer = {
    name : "Rahul",
    phone : 9897546212,
    totalPurchase : 2000,
    amountPaid : 500
};
let remaining = Customer.totalPurchase - Customer.amountPaid;
Customer.amountDue = remaining;
console.log(Customer);
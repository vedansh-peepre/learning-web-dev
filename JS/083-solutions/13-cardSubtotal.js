// You are working on an e - commerce website, and you need to calculate the total cost of items in the shopping cart.Implement a function named calculateTotal that takes an array of products with prices and quantities and returns the total cost.

let cart = [
    { id: 'shoe', price: 5000, rating: 4.2 },
    { id: 'shirt', price: 1000, rating: 3.8 },
    { id: 'watch', price: 2000, rating: 4.7 },
    { id: 'trunk', price: 10000, rating: 5 }
]

const subtotal = (arr) => {
    let sum=0;
    arr.forEach((e) => {
        sum += e['price']        
    });
    return sum;
}

console.log(subtotal(cart));

// subtotal(cart)
const products = [];

for (let i = 1; i <= 100000; i++) {
    products.push({
        id: i,
        name: `Product ${i}`,
        price: Math.floor(Math.random() * 1000) + 1,
        category: ["Electronics", "Clothing", "Furniture"][i % 3],
        stock: Math.floor(Math.random() * 500)
    });
}

// Display first 10 products
console.log(products.slice(0, 10));

// Find a product
const product = products.find(p => p.id === 50000);

console.log("Found Product:", product);

// Sort by price
products.sort((a, b) => a.price - b.price);

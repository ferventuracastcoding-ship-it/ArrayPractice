const staticProducts = new Array(10);

for (let i = 0; i < 10; i++) {
    staticProducts[i] = `Product ${i + 1}`;
}

console.log("Static Array:", staticProducts);
console.log("Length:", staticProducts.length);

//=============================================

const dynamicProducts = [];

for (let i = 1; i <= 100000; i++) {
    dynamicProducts.push({
        id: i,
        name: `Product ${i}`,
        price: Math.random() * 1000
    });
}

// Add a product
dynamicProducts.push({
    id: 100001,
    name: "New Product",
    price: 499.99
});

// Remove a product
dynamicProducts.pop();

console.log("Dynamic Array:", dynamicProducts);
console.log("Total:", dynamicProducts.length);

//=============================================
const dynamicProducts = [];

for (let i = 1; i <= 100000; i++) {
    dynamicProducts.push({
        id: i,
        name: `Product ${i}`,
        price: Math.random() * 1000
    });
}

// Add a product
dynamicProducts.push({
    id: 100001,
    name: "New Product",
    price: 499.99
});

// Remove a product
dynamicProducts.pop();

console.log("Dynamic Array:", dynamicProducts);
console.log("Total:", dynamicProducts.length);
//=============================================
const products2D = [
    ["ID", "Name", "Price"],
    [1, "Laptop", 1200],
    [2, "Phone", 800],
    [3, "Tablet", 500],
    [4, "Monitor", 300]
];

console.log("2D Array:");

for (let row = 0; row < products2D.length; row++) {
    console.log(products2D[row]);
}

// Access product name
console.log(products2D[1][1]);
//=============================================
const products3D = [
    [
        [1, "Laptop", 1200],
        [2, "Desktop", 1500]
    ],
    [
        [3, "Phone", 800],
        [4, "Tablet", 500]
    ],
    [
        [5, "Monitor", 300],
        [6, "Keyboard", 100]
    ]
];

// Display all categories and products
for (let category = 0; category < products3D.length; category++) {
    console.log("Category:", category + 1);

    for (let product = 0; product < products3D[category].length; product++) {
        console.log(products3D[category][product]);
    }
}

// Access first category, first product, product name
console.log(products3D[0][0][1]);

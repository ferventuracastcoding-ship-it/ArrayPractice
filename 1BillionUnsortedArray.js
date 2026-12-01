const TOTAL_PRODUCTS = 1_000_000_000;

const unsortedProducts = new Uint32Array(TOTAL_PRODUCTS);

// Generate 1 billion product IDs
for (let i = 0; i < TOTAL_PRODUCTS; i++) {
    unsortedProducts[i] = i + 1;
}

// Shuffle the array using Fisher-Yates
for (let i = TOTAL_PRODUCTS - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    const temp = unsortedProducts[i];
    unsortedProducts[i] = unsortedProducts[j];
    unsortedProducts[j] = temp;
}

console.log("Total products:", unsortedProducts.length);
console.log(unsortedProducts.slice(0, 10));

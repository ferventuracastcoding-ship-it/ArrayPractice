const TOTAL_PRODUCTS = 1_000_000_000;

// Allocate 1 billion product IDs
const products = new Uint32Array(TOTAL_PRODUCTS);

// Generate products in sorted order
for (let i = 0; i < TOTAL_PRODUCTS; i++) {
    products[i] = i + 1;
}

// Verify sorting
console.log("Total products:", products.length);
console.log("First 10:", products.slice(0, 10));
console.log("Last 10:", products.slice(-10));

// Check whether array is sorted
function isSorted(arr) {
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < arr[i - 1]) {
            return false;
        }
    }
    return true;
}

console.log("Is sorted:", isSorted(products));

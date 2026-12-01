function binarySearch(products, target) {
    let left = 0;
    let right = products.length - 1;

    while (left <= right) {
        const middle = Math.floor((left + right) / 2);

        if (products[middle] === target) {
            return middle;
        }

        if (products[middle] < target) {
            left = middle + 1;
        } else {
            right = middle - 1;
        }
    }

    return -1;
}

const products = new Uint32Array(1000000);

for (let i = 0; i < products.length; i++) {
    products[i] = i + 1;
}

console.log(binarySearch(products, 750000));

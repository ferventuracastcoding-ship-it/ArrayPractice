function mergeSortedArrays(a, b) {
    const result = [];

    let i = 0;
    let j = 0;

    while (i < a.length && j < b.length) {
        if (a[i] <= b[j]) {
            result.push(a[i++]);
        } else {
            result.push(b[j++]);
        }
    }

    while (i < a.length) result.push(a[i++]);
    while (j < b.length) result.push(b[j++]);

    return result;
}

const array1 = [10, 20, 30, 40];
const array2 = [5, 15, 25, 35];

console.log(mergeSortedArrays(array1, array2));

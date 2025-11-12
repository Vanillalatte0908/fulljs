
//output first array us 4 and second output is 12
const array1 = [5, 4, 1, 3];
const array2 = [10, 5, 20, 8, 12];

//const combined = [...array1, ...array2];
//const secondLargest = [...new Set(combined)].sort((a,b) => b - a)[1];
function secondLargest(array){
    const sorted = [...new Set(array)].sort((a,b) => b-a);
    return sorted[1];

}
const result1 = secondLargest (array1);
const result2 = secondLargest (array2);

console.log(result1);
console.log(result2);

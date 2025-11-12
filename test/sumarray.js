// Source - https://stackoverflow.com/a
// Posted by Jason Glass
// Retrieved 2025-11-11, License - CC BY-SA 4.0

// ** Input **
const input1 = [1, 2, 3, 4, 5]
const input2 = [1]
const input3 = '10'

// ** Solution **
function simpleArraySum(ar) {
   let sum = 0;
     for (let i = 0; i < ar.length; i++) {
    sum += ar[i]; 
  }
  return sum; 
}


// ** Testing **
console.log(simpleArraySum(input1))
console.log(simpleArraySum(input2))
console.log(simpleArraySum(input3))

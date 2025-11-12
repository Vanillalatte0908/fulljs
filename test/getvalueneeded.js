// Source - https://stackoverflow.com/a
// Posted by Jason Glass
// Retrieved 2025-11-11, License - CC BY-SA 4.0

// ** Input **
const input1 = [ { id: 1, name: "Laptop", price: 1200 }, { id: 2, name: "Mouse", price: 25 }, { id: 3, name: "Keyboard", price: 75 }];

// ** Solution **
//const foundvalue = input1.find(input1 => input1.price > 1000);

let foundvalue = null;
    for (const num of input1) {
        if (num.price = 75) {
            foundvalue = num;
            break; 
        }
    }

console.log(foundvalue);


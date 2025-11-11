const numbers = [1, 2, 3];
console.log(...numbers); // output: 1 2 3

let max = Math.max(...numbers);
let min = Math.min(...numbers);
console.log("Max:", max); // output: Max: 3
console.log("Min:", min); // output: Min: 1

const fullName = { firstName: "John", lastName: "Doe" }; // output: firstName: "John", lastName: "Doe";
const profile = { age: 30, city: "New York" };

let identity = { ...fullName, ...profile };
let withStatus = { ...identity, status: "active" };
let overide = { ...identity, age: 31 }; // age di overide menjadi 31

console.log(identity);
console.log(withStatus);
console.log(overide);
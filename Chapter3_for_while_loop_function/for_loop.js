// 1. write a program for sum of n natural numbers using for-loop

// let num = prompt("enter the number: ")
// num = Number.parseInt(num)
let num = 4;
let sum = 0;
for( let i = 0; i < num; i++){
  sum += i+1;
}
console.log("sum of n natural number: " + sum);

// 2. write a program to find factorial of number using for-loop

let n = 6;
let fact = 1;
for (let i = 1; i<n+1; i++){
  fact *= i;
}
console.log("factotial of number: " + fact);


// 1: write a program in Javascript to print dataset key and value using for in loop


let obj = {apple: 1, banana: 2, mango: 3 }
for (let i in obj) // for in loop syntax
  { 
  console.log(i) // print keys
  console.log(obj[i]) // print values
  console.log("fruits name: " + i + " is: " + obj[i]) // print key and value pair
}


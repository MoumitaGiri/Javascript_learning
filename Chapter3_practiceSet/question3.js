// 1: write a program to print the marks of a student in an object using for loop

let marks = {
  harry: 98,
  Rohan: 70,
  Aakash: 64
}

for(let i = 0;i<Object.keys(marks).length;i++){
  console.log("marks of " + Object.keys(marks)[i] +  "are " + marks[Object.keys(marks)[i]])
}

// 2. write a program to print the marks of a student in an object using for in loop

for (let key in marks){
  console.log("The marks of " + key +  "are " + marks[key])
}

// 3. write a program to print "try again" until the user enters the correct numbers

let correctNumber = 28926
let i
while (i != correctNumber) {
  console.log("Try again")
  i = prompt("enter the number:")
}
console.log("you have enter the correct number")

// write a program and find the mean of 5 numbers

let a = 4;
let b = 6;
let c = 8;
let d = 10;
let e = 12;

const sum = (x, y, z, i, j)=> {
  return x + y + z + i + j
}
let v = sum(a, b, c, d, e)
console.log(v)
console.log("calculate mean: 40/5 = "+v/5)


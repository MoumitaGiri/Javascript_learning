//question1: Use logical operators to find whether the age of a person lies between 10 and 20 ?

// Solution:

let age = 19;
// one way to write code
// console.log("your age lies in between the range" + ( age>=10 && age<=20))
if(age>=10 && age<=20){
  console.log("your age lies in between the range")
}
else{
  console.log("your age not lies in between the range")
}


//question2: write a program to find whether a number is  
// i) divisible by 2 and 3 
let num = prompt("your age is: ")
num = Number.parseInt(num)
if(num%2==0 && num%3 == 0){
  console.log("this age number is divisible by num")
}
else{
  console.log("this number is not divisible by num")
}

// ii) divisible by 2 or 3
let num2 = prompt("enter the num2: ")
num2 = Number.parseInt(num2)
if(num2%2 == 0 || num2%3 == 0){
  console.log("this number is divisible by either 2 or 3")
}
else{
  console.log("this number is not divisible by 2 nor 3")
}
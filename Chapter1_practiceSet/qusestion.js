//question1: create a variable of type string and try to add a number to it

let a = "harry"
let b = 6
console.log(a+b)

//question2: Use of "typeof" operator to find the datatype of the string in last question

console.log(typeof a+b)

//question3: create a const object in javascript can you change it to hold a number later

// const o = {
//   building: "Home",
//   num: 789,
//   isPrinciple: false
// }
// o = 4


//question4: Try to add a new type to the const object in problem 3 were you able to do it

// o['friend']= "shubham"
// console.log(o) // no we cannot do it

//question5: write a js program to create  a word - meaning object of 5 words

const word = {
  Eloquent: "fluent or persuasive in speaking or writing.",
  Meticulous: "showing great attention to detail; very careful and precise.",
  Transient:"lasting only for a short time; temporary.",
  Resilient: "able to withstand or recover quickly from difficult conditions.",
  Serendipity: "the occurrence of events by chance in a happy or beneficial way."
}
console.log(word['Serendipity'])
console.log(word.Resilient)


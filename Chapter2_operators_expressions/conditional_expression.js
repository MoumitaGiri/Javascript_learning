/*conditional expression (if, else if, else)
***Important notes***
This is because prompt() is not available in Node.js — it’s a browser-only function (part of the browser’s window object).If you just want to test prompt() and alert(), copy your code into a browser console or an .html file in between script tag
*/

let a = prompt("hey harry thanks for teaching me");

a = Number.parseInt(a);  // converting the string to number
console.log(typeof a);

if(a>0){
  alert("this is a valid age");
}

else if(a<9){
  alert("you are a kid and you cannot even think of driving");
}
else if(a<18 && a>9){
  alert("You can drive");
}
else{
  alert("this is an invalid age");
}
console.log("Done")
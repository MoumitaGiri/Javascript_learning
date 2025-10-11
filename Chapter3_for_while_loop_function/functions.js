// functions

let a = 1;
let b = 2;
let c = 3;

function onePlusAvg(x,y){
  return 1 + (x + y)/2
}
console.log("one plus average of a and b is: ", onePlusAvg(a,b))
console.log(a+(b+c)/2)

// arrow function
const hello = ()=>{ 
  console.log("hello")
  return "hi"
}
let v = hello()
console.log(v)

// arrow function
const sum = (p, q)=>{
  return p + q
}
let y = sum(9,8)
console.log(y)



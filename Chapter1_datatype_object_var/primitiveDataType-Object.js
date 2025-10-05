// nn bb ss u (7 primitive data type)

let a = null;
let b = 345;

let c = true; // can also be false
let d = BigInt("567") + BigInt("3")

let e = "Harry"
let f = Symbol("I am a nice symbol")

let g = undefined

console.log(a,b,c,d,e,f,g)
console.log(typeof a, typeof b, typeof c, typeof d, typeof e, typeof f, typeof g)

// object in JS
// below structure is an object in Javascript only not dictionary, this structure is Dictionary in python only
const item = {
  "Harry": true,
  "Shubh": false,
  "Rohan": 567,
  "Lovish": undefined
}
console.log(item["Lovish"])
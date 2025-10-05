// if-else for range
let score = 85;
if (score >= 90) {
  console.log("Grade A");
} else if (score >= 75) {
  console.log("Grade B");
} else {
  console.log("Grade C");
}

// switch for fixed options
let fruit = "apple";
switch (fruit) {
  case "apple": console.log("Red fruit"); break;
  case "banana": console.log("Yellow fruit"); break;
  default: console.log("Unknown fruit");
}

// ternary for short condition
let age = 20;
console.log(age >= 18 ? "Adult" : "Minor");
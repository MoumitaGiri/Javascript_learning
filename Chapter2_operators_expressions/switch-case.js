/* Homework - explore switch statement and write a basic program

 ***imp note***: Important: The break keyword

If you don’t use break, JavaScript will keep executing the next cases even if one matched — this is called “fall-through”.

let color = "red";

switch (color) {
  case "red":
    console.log("Stop!");
  case "yellow":
    console.log("Get ready!");
  case "green":
    console.log("Go!");
  default:
    console.log("Unknown signal");
}
output:
Stop!
Get ready!
Go!
Unknown signal
***note***: That’s why we usually add break after each case.
*/
//using grouping of case to write switch case
let fruit = "kiwi";
switch (fruit){
  case "greenapple":
  case "pineapple":
  case "apple":
    console.log("this is a fruit");
    break;
  case "orange":
    console.log("this is a fruit orange");
    break;
  case "mango":
    console.log("this is a fruit mango");
    break;
  default:
    console.log("don't know this item");
}

//without using break statement what should be the output
let a = 9;
switch (a){
  case 1:
    console.log("this is odd number: 1")
  case 3:
    console.log("this is odd number: 3")
  case 5:
    console.log("this is odd number: 5")
  case 7:
    console.log("this is odd number: 7")
  case 9:
    console.log("this is odd number: 9")
  default:
    console.log("other numbers are even in between 1 to 9")
}

//using expression write switch case
let age = 18;
switch(true){
  case (age>=1 && age<13):
    console.log("Child");
    break;
  case (age>=13 && age<20):
    console.log("Teenager");
    break;
  case (age>=20 && age<61):
    console.log("Adult");
    break;
  default:
    console.log("Senior Citizen")
}



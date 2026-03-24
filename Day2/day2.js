// Q1

// Using var
for (var i = 0; i < 3; i++) {
    console.log("var inside loop:", i);
}
console.log("var outside loop:", i);
// Using let
for (let j = 0; j < 3; j++) {
    console.log("let inside loop:", j);
}
// Using const
const numbers = [1, 2, 3];

for (const num of numbers) {
    console.log("const inside loop:", num);
}


// Q2
function test() {
    if (true) {
        var a = 5;
        let b = 10;
    }

    console.log(a); // works
    console.log(b); // error
}

test();

// Q3
var x = 10;
var x = 20; //  allowed
console.log(x);

let y = 10;
// let y = 20; //error

const z = 10;
// const z = 20; //error


// Q4
const car = {
    name: "Lamborgini",
    price: 4.18 crore;
};




// Q5
// var
console.log(a);  //undefined
var a = 10;
//let
console.log(b);  //Temporal Dead Zone error
let b = 20;



//Q6
function tdz() {
    // console.log(b);  //Temporal Dead Zone error
    let b = 20;
    console.log(b);
}

// Q7

// let
let value = 100;

{
  let value = 200; // shadows outer variable
  console.log(value); // 200
}
console.log(value); // 100

//var
var num = 50;

{
  var num = 80; // overrides outer variable
//   console.log(num); //80
}

console.log(num); // 80




// Q8
// Function Declaration
sayHello(); // calling first

function sayHello() {
  console.log("Hello");
}
// Function expression
sayHi(); //Error

var sayHi = function () {
  console.log("Hi");
};
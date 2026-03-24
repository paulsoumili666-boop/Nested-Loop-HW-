// Q4
let arr = [10, 20, 30, 40];

let sum = 0;

for (let i = 0; i < arr.length; i++) {
  sum = sum+ arr[i];
}

let average = sum / arr.length;

console.log("Sum:", sum);
console.log("Average:", average);

// Q8
let arr = [1, 2, 3, 4, 5, 6];

let evennum = arr.filter(function(num) {
  return num % 2 === 0;
});

console.log(evennum);
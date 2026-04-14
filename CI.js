let p = Number(prompt("Enter the principle"));
let r = Number(prompt("Enter the rate of interest"));
let t = Number(prompt("Enter the time in years"));

//ci = A - p;

console.log(p * Math.pow(1 + r/100 , t) - p);











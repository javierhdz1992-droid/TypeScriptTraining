let age:number = 25;
let isAdult:boolean = age >= 18 ? true : false;
console.log("isAdult " + isAdult); // Output: isAdult true

age = 25;
isAdult = age >= 18 ? true : false;
console.log("isAdult " + isAdult); // Output: isAdult false

let canWatchMovie:string = age >= 18 ? "You can watch the movie." : "You cannot watch the movie.";
console.log(canWatchMovie);

let statusValue = typeof age
console.log("statusValue " + statusValue); // Output: statusValue number

let firstName:string = "John";
let statusValue2 = typeof firstName
console.log("statusValue2 " + statusValue2); // Output: statusValue2 string
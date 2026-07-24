let isLoggedInUser: boolean = true;
let isAdminUser: boolean = false;

console.log("Verifying && operator: " + (isLoggedInUser && isAdminUser)); // Output: false
console.log("Verifying || operator: " + (isLoggedInUser || isAdminUser)); // Output: true
console.log("Verifying ! operator: " + (!isLoggedInUser)); // Output: false
console.log("Verifying ! operator: " + (!isAdminUser)); // Output: true
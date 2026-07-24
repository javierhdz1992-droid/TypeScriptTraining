//Number Data Type
var empID: number = 101;
console.log("Employee ID: " + empID);

var empAccountBalance: number = -1000.50;
console.log("Employee Account Balance: " + empAccountBalance);

//Infinity and NaN
var number: number = 1000/0;
console.log("Number: " + number);

var num: number = -3 / 0;
console.log("Num: " + num);

var result: number = Number("abc") / 10;
console.log("Result: " + result);

//String Data Type
var empFirstName: string = "Javier";
var empLastName: string = "Smith";
console.log("Employee Name: " + empFirstName + " " + empLastName);

//Boolean Data Type
var isLoggedIn: boolean = false;
console.log("Is Logged In: " + isLoggedIn);

//Undefined Data Type
let itemCount: undefined;
console.log("Item Count is: " + itemCount);

let empLastLogin: null;
empLastLogin = null; //variable value must be set explicitly.
console.log("Employee Last Login: " + empLastLogin);
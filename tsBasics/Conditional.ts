// let studentAge: number = 10;

// if (studentAge >= 18) {
//     console.log("You are elegible to vote.");
// }else {
//     console.log("You are not elegible to vote.");
// }

// /*
// I want to identify the largest number.
// */

// let firstNumber: number = 10;
// let secondNumber: number = 20;
// let thirdNumber: number = 30;

// if(firstNumber > secondNumber && firstNumber > thirdNumber) {
//     console.log("First number is bigger");
// }else if (secondNumber > firstNumber && secondNumber > thirdNumber) {
//     console.log("Second number is bigger");
// }else {
//     console.log("Third number is bigger");
// }


let empSalary: number = 25000;

if(empSalary >= 20000) {
    console.log("You are eligible for a bonus.");

    let bonusAmount: number = empSalary * 0.3;
    if(bonusAmount > 5000) {
        console.log("Your bonus amount is " + bonusAmount);
        console.log("You are eligible for share options.");
    } else{
        console.log("Your bonus amount is " + bonusAmount);
        console.log("You are not eligible for share options.");
    }
}
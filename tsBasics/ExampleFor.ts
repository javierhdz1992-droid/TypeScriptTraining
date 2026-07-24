// let i: number = 1;

// for (i = 1; i <= 10; i++) {
//     console.log("Value of i: " + i);
// }

// for(let j: number = 1; j <= 10; j++) {
//     console.log("Value of j: " + j);
// }

// if number % 2 == 0 --> even number
// if number % 2 != 0 --> odd number

for(let k: number = 1; k <= 20; k++) {
    if(k % 2 == 0) {
        console.log("Even number: " + k);
    } else {
        console.log("Odd number: " +k);
    }
}

//print numbers from 1 to 10 but If 5 is there then break the loop

for(let m: number = 1; m <= 10; m++) {
    console.log("Value of m: " + m);
    if(m == 5) {
        console.log("Breaking the loop");
        break;
    }
}
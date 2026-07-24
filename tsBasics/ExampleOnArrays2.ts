let array1: number [] = [501, 601, 701];
let array2: number [] = [102, 202, 902];
//Concanenating two arrays using concat method, it does not modify the original arrays but returns a new array
let array3: number [] = array1.concat(array2); // Concatenating two arrays

console.log('Array 1: ', array1);
console.log('Array 2: ', array2);
console.log('Concatenated Array: ', array3);

//Concatenating two arrays using toString method using comma as a separator.
console.log('Concatenated Array using toString(): ', array3.toString()); // Converting array to string for better visualization

//IndexOf method to find the index of an element in the array, it returns -1 if the element is not found
console.log('Index of 202 in array3: ', array3.indexOf(202)); // Finding index of an element
console.log('Index of 999 in array3: ', array3.indexOf(999)); // Finding index of an element that does not exist

//Find a particular value
console.log('Find example: ', array3.find((value) => value > 600)); // Finding the first element that is greater than 600

//Chech for includes method to check if an element exists in the array, it returns true if the element is found and false otherwise
console.log('Does array3 include 701? ', array3.includes(701)); // It returns true
console.log('Does array3 include 999? ', array3.includes(999)); // It returns false

//Sort order of the array.
console.log('Sorted order is: ', array3.sort((a,b)=> a-b)) // ascending order
console.log('Sorted order is: ', array3.sort((a,b)=> b-a)) // ascending order 
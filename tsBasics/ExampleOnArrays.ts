let nameArray: string [] = ['John', 'Jane', 'Doe'];

console.log('Name Array: ', nameArray);

/*Elements in the array can be accessed using index, index starts from 0
nameArray[0] --> 'John'
nameArray[1] --> 'Jane'
nameArray[2] --> 'Doe'
*/
console.log('2nd element in the array: ', nameArray[1]);

for(let p: number = 0; p < nameArray.length; p++) {
    console.log(`Element at index ${p} is: ${nameArray[p]}`);
}

/*We can also add new elements to the array using push method*/
nameArray.push('Danny');
console.log('Updated Name Array: ', nameArray);

nameArray.unshift('Alice'); // Adds an element at the beginning of the array
console.log('Updated Name Array after unshift: ', nameArray);

nameArray.pop(); // Removes the last element
console.log('Updated Name Array after pop: ', nameArray);

nameArray.shift(); // Removes the first element
console.log('Updated Name Array after shift: ', nameArray);

nameArray[1] = 'Surendra'; // Modifying an element at index 1
console.log('Updated Name Array after modification: ', nameArray);
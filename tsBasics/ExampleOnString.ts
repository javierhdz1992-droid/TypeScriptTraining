let inputString: string = "  Hello TypeScript  ";
let outputString: string = "Hello JavaScript";

//Get total number of characters in the input string
console.log("Total number of characters in input string: " + inputString.length);

//Concatenate two strings
console.log("After concatenation: " + inputString + " this is a concatenated string.");

//Get character at a specific index
console.log("Character at index 0: " + inputString.charAt(0));
console.log("Character at index 6: " + inputString.charAt(6));

//Replace Hello with Hi
let replacedString: string = inputString.replace("Hello", "Hi");
console.log("After replacement: " + replacedString);

//Convert to lowercase
console.log("Lowercase: " + inputString.toLowerCase());

//Convert to uppercase
console.log("Uppercase: " + inputString.toUpperCase());

//Split given string into multiple substrings based on space
console.log("Split the string: " + inputString.split(" "));

//Trim the string to remove leading and trailing whitespace
console.log("After Trim: '" + inputString.trim() + "'");
 
//Check wheter the string starts with "Hello"
console.log("Does the string start with 'Hello'? " + inputString.trim().startsWith("Hello"));

//Check whether the string ends with "TypeScript"
console.log("Does the string end with 'Script'? " + inputString.trim().endsWith("Script"));

//Check whether the string includes "TypeScript"
console.log("Does the string include 'TypeScript'? " + inputString.includes("TypeScript"));

//Check whether the string includes "JavaScript"
console.log("Does the string include 'JavaScript'? " + inputString.includes("JavaScript"));


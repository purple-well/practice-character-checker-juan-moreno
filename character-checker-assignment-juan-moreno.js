const input = require('readline-sync');
let word = input.question("Enter a word or phrase: ");
let index = input.question("Enter an index number: ");
let position = Number(index);
console.log("The character at index " + position + " is: " + word[position]);
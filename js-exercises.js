numbers = [1, 2, 3, 4, 11, 20, 4];
strings = ["hellooo", "roniiii"];
bools = [false, true, true, true, false];
users = [
    { name: "noa", age: 19 },
    { name: "tomer", age: 21 }
];

console.log(`ex1: ${JSON.stringify(stringsConverter(numbers))}`);
console.log(`ex2: ${JSON.stringify(filterEvenNumbers(numbers))}`);
console.log(`ex3: ${sumNumbers(numbers)}`);
console.log(`ex5: ${includesGreaterThanTen(numbers)}`);
console.log(`ex6: ${isAllStrings(strings)}`);
console.log(`ex7: ${findFirstGreaterThanTen(numbers)}`);
console.log(`ex8: ${findFirstIndexGreaterThanTen(numbers)}`);
console.log(`ex9: ${JSON.stringify(sortAscending(numbers))}`);
console.log(`ex10: ${JSON.stringify(sortDescending(numbers))}`);
console.log(`ex11: ${JSON.stringify(falseFilter(bools))}`);
console.log(`ex12: ${JSON.stringify(countOccurrence(numbers))}`);
console.log(`ex13: ${JSON.stringify(squareArray(numbers))}`);
console.log(`ex14: ${JSON.stringify(excludeNumber(numbers, 4))}`);
console.log(`ex15: ${JSON.stringify(includesNumber(numbers))}`);
console.log(`ex16: ${JSON.stringify(checkAllPositive(numbers))}`);
console.log(`ex17: ${JSON.stringify(concatenateStrings(strings))}`);
console.log(`ex18: ${JSON.stringify(doubleNumbersGraterThanTen(numbers))}`);
console.log(`ex19: ${JSON.stringify(getUsernames(users))}`);
console.log(`ex20: ${JSON.stringify(getSpecificValue(users, "name", "noa"))}`);
console.log(`ex21: ${JSON.stringify(multipliedByIndex(numbers))}`);
console.log(`ex22: ${JSON.stringify(findMaxNumber(numbers))}`);
console.log(`ex23: ${JSON.stringify(removeByCondition(numbers, number => number > 10))}`);
console.log(`ex24: ${JSON.stringify(containsPalindrom(strings))}`);
console.log(`ex25: ${JSON.stringify(customMap(numbers, number => number * number))}`);
console.log(`ex27: ${JSON.stringify(countCharacter("noasok"))}`);


// 1 Use the map function to convert an array of numbers into an array of strings.
function stringsConverter(numbers) {
    return numbers.map(number => number.toString());
}
// 2 Use the filter function to get all the even numbers from an array.
function filterEvenNumbers(numbers) {
    return numbers.filter(number => number % 2 === 0);
}
// 3 Use the reduce function to find the sum of an array of numbers.
function sumNumbers(numbers) {
    return numbers.reduce((sum, currentNumber) => sum + currentNumber, 0);
}

// 4 Combine map and filter to convert all even numbers in an array to strings, leaving odd numbers unchanged.
function convertEvenToString(numbers) {
    return numbers.filter(number => number % 2 == 0).map(number => number.toString());
}

// 5 Use the some function to check if an array includes at least one number greater than 10.
function includesGreaterThanTen(numbers) {
    return numbers.some(number => number > 10);
}
// 6 Use the every function to check if all elements in an array are strings.
function isAllStrings(array) {
    return array.every(value => typeof value === "string");
}
// 7 Use the find function to get the first element in an array that is greater than 10.
function findFirstGreaterThanTen(numbers) {
    return numbers.find(number => number > 10);
}
// 8 Use the findIndex function to find the position of the first number greater than 10 in an array.
function findFirstIndexGreaterThanTen(numbers) {
    return numbers.findIndex(number => number > 10);
}
// 9 Use the sort method to sort an array of numbers in ascending order.
function sortAscending(numbers) {
    return numbers.sort((a, b) => a - b);
}
// 10 Use the sort method to sort an array of strings in descending order.
function sortDescending(numbers) {
    return numbers.sort((a, b) => b - a);
}
// 11 Create a function that removes all falsy values from an array using filter.
function falseFilter(array) {
    return array.filter(value => value !== false);
}
// 12 Use reduce to count the occurrence of each number in an array and return an object.
function countOccurrence(numbers) {
    return numbers.reduce((counter, currentNumber) => {
        counter[currentNumber] = (counter[currentNumber] || 0) + 1;
        return counter;
    }, {});
}
// 13 Use map to create a new array containing the square of each number in the original array.
function squareArray(numbers) {
    return numbers.map(number => number * number);
}
// 14 Write a function using filter to exclude a specific value from an array.
function excludeNumber(numbers, value) {
    return numbers.filter(number => number != value);
}
// 15 Use the some function to determine if any array element is of type 'number'.
function includesNumber(array) {
    return array.some(value => typeof value === "number");
}
// 16 Use the every function to check if every element in an array is greater than 0.
function checkAllPositive(numbers) {
    return numbers.every(number => number > 0);
}
// 17 Use reduce to concatenate strings in an array, separating them by a space character.
function concatenateStrings(strings) {
    return strings.reduce((result, currentString) => result + " " + currentString);
}
// 18 Use map to double each number in an array, then use filter to keep only those that are greater than 10.
function doubleNumbersGraterThanTen(numbers) {
    return numbers.map(number => number + number).filter(number => number > 10);
}
// 19 Write a function that takes an array of users (objects) and returns an array of usernames using map (assume each object in the array has property username).
function getUsernames(users) {
    return users.map(user => user.name);
}
// 20 Write a function that receives an array of objects, a name of a property and a value and uses find to locate the first object in the array with a specified property value.
function getSpecificValue(objects, property, value) {
    return objects.find(object => object[property] === value);
}
// 21 Create a function that returns a new array with each element multiplied by its index using map.
function multipliedByIndex(numbers) {
    return numbers.map((number, index) => numbers[index] = number * index);
}
// 22 Use the reduce method to find the maximum number in an array.
function findMaxNumber(numbers) {
    return numbers.reduce((max, current) =>
        current > max ? current : max
    );
}
// 23 Write a function using filter to remove specific items from an array based on a callback condition.
function removeByCondition(array, condition) {
    return array.filter(value => condition(value));
}
// 24 Use the some function to check if there exists an element in the array that is a palindrome (assume all values are strings).
function containsPalindrom(strings) {
    return strings.some(str => str === str.split("").reverse().join(""));
}
// 25 Implement a custom function that mimics the behavior of the map function without using Array.prototype.map.
function customMap(array, callback) {
    let result = [];
    for (let i = 0; i < array.length; i++) {
        result[i] = callback(array[i]);
    }
    return result;
}
// 26 Implement a custom function that mimics the behavior of the filter function without using Array.prototype.filter.
function customFilter(array, condition) {
    let result = [];
    for (let i = 0; i < array.length; i++) {
        if (condition(array[i])) {
            result.push(array[i]);
        }
    }
    return result;
}
// 27 Create a function that uses reduce to count the number of each character in a string.
function countCharacter(string) {
    string = string.split("");
    return string.reduce((counter, currentCharacter) => {
        counter[currentCharacter] = (counter[currentCharacter] || 0) + 1;
        return counter;
    }, {});
}
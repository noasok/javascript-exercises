const str = "Hi Noa, good luck in your JavaScript exercises!";

console.log(containsJavaScript(str));
console.log(countVowels(str));
console.log(secondOOccurence(str));
console.log(extractTen(str));
console.log(convertToArray(str));
console.log(replaceSpaces(str));
console.log(extractSubstring(str));
console.log(concatenateString(str));
console.log(removeOccurences(str));
console.log(convertToCamelCase(str));
console.log(removeDuplicates(str));
console.log(insertString(str));
console.log(swapCase(str));
console.log(longestConsecutive(str));
console.log(removeLastWord(str));
console.log(capitalizeWords(str));
console.log(reverseAllWords(str));
console.log(replaceToFollowingLetter(str));
console.log(insrtComma(str));
console.log(mostFrequent("str"));
console.log(rotateByNUmber(str, 2));
console.log(checkPalindrom("1221"));



// 1 Check if the string stored in 'str' contains the word 'JavaScript' regardless of case.
function containsJavaScript(str) {
    return str.toLowerCase().includes("javascript");
}
// 2 Count the number of vowels (a, e, i , o, u) in the string stored in 'str'.
function countVowels(str) {
    const vowels = "aeiou";
    return str.toLowerCase().split("").reduce((count, letter) => {
        return vowels.includes(letter) ? count + 1 : count;
    }, 0);
}
// 3 Find the index of the second occurence of the letter 'o' in the string stored in 'str'.
function secondOOccurence(str) {
    let firstIndex = str.toLowerCase().indexOf('o');
    return firstIndex > -1 ? str.toLowerCase().indexOf('o', firstIndex + 1) : -1;
}
// 4 Extract the first 10 characters from the string stored in 'str'.
function extractTen(str) {
    return str.slice(10);
}
// 5 Convert the string stored in 'str' into an array of characters.
function convertToArray(str) {
    return str.split("");
}
// 6 Replace all spaces in the string stored in 'str' with hypends '-'.
function replaceSpaces(str) {
    return str.replaceAll(" ", "-");
}
// 7 Extract the substring between the 5th and 15th characters (inclusive) from the string stored in 'str'.
function extractSubstring(str) {
    return str.slice(4, 15);
}
// 8 Concatenate the string stored in 'str' with another string: "Have a great day!".
function concatenateString(str) {
    return str.concat(" Have a great day!");
}
// 9 Remove all occurences of the word 'the' from the string stored in 'str'.
function removeOccurences(str) {
    return str.replaceAll(" the ", " ");
}
// 10 Convert the string stored in 'str' into camelCase
function convertToCamelCase(str) {
    return str.replaceAll(" ", "_");
}
// 11 Remove all duplicate characters from the string stored in 'str'.
function removeDuplicates(str) {
    return str.split("").reduce((result, letter) => {
        return result.includes(letter) ? result : result.concat(letter);
    }, "");
}
// 12 Insert the string "string" before the word 'exercises' in the string stored in 'str'.
function insertString(str) {
    return str.split(" ").reduce((result, curr) => {
        return curr.includes("exercises") ? result.concat("string ", curr) : result.concat(curr, " ");
    }, "").trim();
}
// 13 Swap the case of all the letters in the string stored in 'str'.
function swapCase(str) {
    return str.split("").reduce((result, curr) => {
        return curr === curr.toLowerCase() ? result.concat(curr.toUpperCase()) : result.concat(curr.toLowerCase());
    }, "");
}
// 14 Find the longest substring of consecutive repeating characters in the string stored in 'str'.
function longestConsecutive(str) {
    if (str.length === 0)
        return "";

    let currentSub = str[0];
    let longestSub = str[0];

    for (let i = 1; i < str.length; i++) {
        if (str[i] === str[i - 1]) {
            currentSub += str[i];
        } else {
            currentSub = str[i];
        }

        if (currentSub.length > longestSub.length) {
            longestSub = currentSub;
        }
    }
    return longestSub;
}
// 15 Remove the last word from the string stored in 'str'.
function removeLastWord(str) {
    return str.slice(0, str.lastIndexOf(" "));
}
// 16 Capitalize each word in the string stored in 'str'.
function capitalizeWords(str) {
    return str.split(" ").map(word => word[0].toUpperCase() + word.slice(1)).join(" ");
}
// 17 Reverse each word in the string stored in 'str'.
function reverseAllWords(str) {
    return str.split(" ").map(word => word.split("").reverse().join("")).join(" ");
}
// 18 Replace each letter in the string stored in 'str' with the letter following it in the alphabet (e.g, 'a' becomes 'b', 'b' becomes 'c', etc.).
function replaceToFollowingLetter(str) {
    return str.split("").map(char => {
        return /^[A-Za-z]+$/.test(char) ? String.fromCharCode(char.charCodeAt(0) + 1) : char;
    }).join("");
}
// 19 Insert a comma after every third character in the string stored in 'str'.
function insrtComma(str) {
    return str.split("").map((char, index) => (index + 1) % 3 === 0 ? char + "," : char).join("");
}
// 20 Find the most frequent character in the string stored in 'str'.
function mostFrequent(str) {
    let maxCount = 0;
    let tempCounter = 1;
    const chars = str.split("");
    let mostFrequent = chars[0];
    for (let i = 0; i < chars.length; i++) {
        const currentChar = chars[i];
        for (let j = 0; j < chars.length; j++) {
            if (chars[j] === currentChar) {
                tempCounter = tempCounter + 1;
                if (tempCounter > maxCount) {
                    maxCount = tempCounter;
                    mostFrequent = currentChar;
                }
            }
        }
        tempCounter = 1;
    }
    return mostFrequent;
}
// 21 Write a function the rotates the string stored in 'str' by a certain number of positions (e.g., if rotating by 1, 'abc' becomes 'cab').
function rotateByNUmber(str, positionNumber) {
    const strings = str.split(" ");
    for (let i = 0; i < positionNumber; i++) {
        const lastString = strings.shift();
        strings.push(lastString);
    }
    return strings.join(" ");
}
// 22 Check if the string stored in 'str' is a valid palindrome when considering only alphanumeric characters and ignoring case.
function checkPalindrom(str) {
    const chars = str.split("");
    for (let i = 0; i < chars.length; i++) {
        if (chars[i] !== chars[chars.length - 1 - i] && /^[A-Za-z]+$/.test(chars[i])) {
            return false;
        }
    }
    return true;
}
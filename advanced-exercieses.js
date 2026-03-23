// 1 Implement a function that takes an array of objects representing people with a name and age property. Use filter and find to return the name of the oldest person who is under 50 years old.

// 2 Write a function that transforms an array of strings into an object where each string is a property with its value veing its length. Use reduce to achieve this.

// 3 Given an array of transactions where each transaction is an object { userId: 1, amount: 10, operation: 'but' }, use reduce to calculate the net amolunt (sum of 'buy' amounts minus 'sell' amounts) forr a specific userId.

// 4 Create a function that takes an array of numbers and return an array of arrays. Each sub-array should group sequential numbers together. Use a combination of reduce and other array methods. Example input: [1, 2, 3, 5, 6, 7, 9], output: [[1, 2, 3], [5, 6, 7], [9]].

// 5 Implement a function that takes two parameters: an array of objects, each with id and name properties, and an array of ids. The function should return an array of names corresponding to the ids, preserving the order of ids. Use map and find inside the function.

// 6 Implement a custom flatMap function that mimics the behavior of Array.prototype.flatMap.
// Additionally, extend its functionality to include depth control, allowing the user to specify how deep the flattening should occur.
// Example usage: customFlatMap(array, callback, depth)

// 7 Create an asynchronous reduce function that works similarly to Array.prototype.reduce but can handle asynchronous callbacks. This function should be able to process promises returned by the callback function in sequence.
// Example usage: asyncReduce(array, asyncCallback, initialValue)

// 8 Write a function that updates an object immutably, given a path (as an array of keys) and a value. The function should not modify the original object but return a new object with the update applied. Handle nested structures appropriately.
// Example usage: immutableUpdate(data, ['level1', 'level2', 'key'], newValue).
// Example input: immutableUpdate({ "a": 1, "b": { "c": 2, "d": 3, "e": { "f": 4, "g": 5 }, "h": 6 }}, ['b', 'e', 'f'], 222), output: { "a": 1, "b": { "c": 2, "d": 3, "e": { "f": 222, "g": 5 }, "h": 6 }

// 9 Write a function that selects an item from an array at random, where each item has a different probability of being selected. The function should take an array of objects, each object should have a value and a weight property.
// Example usage: weightedRandomSelect([{ value: 'A', weight: 1 }, { value:: 'B', weight: 3}])


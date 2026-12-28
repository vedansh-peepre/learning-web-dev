// concept of array will be studied
// array are mutable objects in JS, and multiple kinds of val can be stored in a single array

arr = [1, 5, 68, 9, .6]

console.log(arr, typeof arr)
console.log(arr.length)
console.log(arr[0])
console.log(arr[2])

arr[0] = 6969 //mutable
console.log(arr)

// basic functions / methods of an array
console.log("\nMethods of array:")
console.log(arr.toString())
console.log(arr.join(" & "))
console.log(arr.pop()) // removes and returns the last element
console.log(arr.push("STEEL")) // adds elem at the LAST pos (returns length of updated array)
console.log(arr)

console.log(arr.shift()) // removes and returns the first element
console.log(arr.unshift("MAX")) // adds elem at the FIRST pos (returns length of updated array)
console.log(arr)

delete arr[4] // deletes that item and leaves it as undifinied value
console.log(arr, "\n")

//concat
let b1 = [10, 20, 30]
let b2 = [1, 2, 3, 4]
let b3 = b1.concat(b2)
console.log(b3)

// sort
console.log(b3.sort()) //and modifies the original array
// [1, 10, 2, 20, 3, 30, 4] -- output of the sort (yes)
console.log(b3, "\n")

// splice
let num = [1, 2, 3, 4, 5, 6]
num.splice(2, 2, 788, 87897, 5454, 33)
console.log(num)

// slice
console.log(num.slice(2, 4))

// reverse
console.log(num.reverse())




/*
footnotes/digest-

array - an mutable object which can store multiple heterogenous elements in continuous manner

functions / methods of an array - 
* .length - returns length
* .pop() - removes and returns the last element of an array
* .push() - adds an element to the last pos, and returns the new length
* .shift() - removes and returns the first element of an array
* .unshift() - adds an element to the first pos, and returns the new length
* .splice() - removes a certain no. of elements from a given index, optionally, can add other elements from that index
* .slice() - returns elements to an array from an index (and optionally to an index)
* .sort() - sorts the array (this arrangement is different from numerical ascending order, it's computer ascending order)
* .reverse() - reverses the elements of an array 

*/
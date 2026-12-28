//// LOOPS ////

let arr = [1, 2, 31, 5, 6, 8, 12]
// for
// for (let i = 0; i < arr.length; i++) {
//     const element = arr[i];
//     console.log(element)
// }

// foreach
// arr.forEach((value, index, arr) => {
//     console.log(value, index, arr)
// });

// for in
let obj = {
    a: 1,
    b: 2,
    c: 3
}

// for (const key in obj) {
//     if (!Object.hasOwn(obj, key)) continue;
//     const element = obj[key];
//     console.log(key, element)  

// }

// for of
// for (const elem of arr) {
//     console.log(elem)
// }


//// MAP, FILTER, REDUCE ////
let a = [1, 3, 5, 7, 9, 11]

// map
//-- this is to minimize the code, generally when making new array from some other obj
// let newA = a.map(e => {
//     return e ** 2
// })
// console.log(newA)

// filter
//-- to assign a filter function to an array
// const greaterThanSeven = (e) =>{
//     if (e>7){
//         return true
//     }
//     return false
// }
// console.log(a.filter(greaterThanSeven))

// reduce
//-- reduces the array into one element

//say we've to add all the values of an array
console.log(a.reduce((a,b)=>{
    return a+b
}))


/* footnotes / digest

there're some loops in arrays-
* foreach - returns a value for each elem of an array - is a method, not totally a loop
* forin - used to iterate over an object mainly which has a key and an elemnt
* forof - used to iterate over an array

* map - function used to iterate over an object (can be array) and generate an array
* filter - used to add a filter to an array
* reduce - used to reduce an array to a single number/element by means of some func (e.g sum, multiply)

*/
// Write a JavaScript program to find average of numbers in an array using spread Syntax
const arr = [2,4,6,9]

// function avg(a){
//     return a.reduce((a,b) =>{
//         return a+b
//     }) / a.length
// }
// console.log(avg(arr)); -- using reduce

function avg2(a,b,c,d){
    return (a+b+c+d)/ 4
}

console.log(avg2(...arr))
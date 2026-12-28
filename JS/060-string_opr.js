console.log("This is string tutorial")

//strings are immutable
console.log();
let a = "Vedansh"
console.log(a[0])
console.log(a[50])
console.log(a[-2])

// template literals
console.log();
real_name = "Rahul"
friend = "Pankaj"
console.log("The name is " + real_name + " and his friend is " + friend)
console.log(`The name is ${real_name} and his friend is ${friend}`) // like f-strings

// escape characteristics
console.log();
// [maybe that's what it is called]
// console.log('Matthew D'costa') //throws an error
console.log('Matthew D\'costa'); // same with double quotes
console.log("Matthew \nDcosta"); // new line character
console.log("Matthew \tDcosta"); // tab character
console.log("Matthew \rD c o"); // overwrite prev character

// more operations
console.log();
let x = 'Shivam'
let y = 'Madhur'
console.log(x.slice(1))
console.log(x.slice(1, 5))
console.log(x.length) // it's a property not a function
console.log(x.toUpperCase())
console.log(x.toLowerCase())
console.log(x.replace("Sh", "11"))
console.log(x.concat(y, "Madhav", "Shiva", "Reddy", "[iykyk]")) // could be done using `+` as well

console.log(x); // the string is still not manipulated since it's immutable

// classic function here, much like cpp, but instead of return_type, it just uses `funtion`
function greetings(name) {
    console.log("Hellow there, " + name + " san!")
}

greetings("vedansh")

// another example
function sum(a, b, c = 3) { // here, c is a default parameter, whose val is 3, unless defined otherwise
    // console.log(a + b)
    return a + b + c
}

result = sum(8, 6)
console.log("Your result is: " + result)

result2 = sum(10, 10)
result3 = sum(10, 10, 8)
console.log("Your another result is: " + result2)
console.log("Your really another result is: " + result3)


// arrow function
// -- this is used in cases where we'll call this / use this function inside another function (plus is convenient maybe)
// -- so we save it as a variable
const func1 = (x) => { // here, c is a default parameter, whose val is 3, unless defined otherwise
    console.log("hey, i'm an arrow function " + x)
}

func1(56)
func1(3121)
func1(546)

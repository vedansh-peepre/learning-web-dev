/* Create a faulty calculator using JavaScript

This faulty calculator does following:
1. It takes two numbers as input from the user
2. It perfoms wrong operations as follows:

+ ---> -
* ---> +
- ---> /
/ ---> **

It performs wrong operation 10% of the times

*/

/* for this, we'll use `Math.random()` funtion
and check whether the output is less than 0.1 or not to make a prob of 10%

*/

// 10% prob



let faulty_calci = (a, b, opr) => {
    let p = Math.random()

    if (p < 0.1) {
        // welcome to good calculations
        if (opr == '+') {
            return a - b
        }

        else if (opr == '-') {
            return a / b
        }

        else if (opr == '*') {
            return a + b
        }
        else if (opr == '/') {
            return a ** b
        }
        else {
            return "Please enter a valid operation from [+, -, *, /] in string format"
        }
    }

    else{
        if (opr == '+') {
            return a + b
        }

        else if (opr == '-') {
            return a - b
        }

        else if (opr == '*') {
            return a * b
        }
        else if (opr == '/') {
            return a / b
        }
        else {
            return "Please enter a valid operation from [+, -, *, /] in string format"
        }
    }

}

result = faulty_calci(5, 5, '/')

console.log(result)


// it might be a highly inefficient way to write it since i dont know how to take
// input from the user and pass the operation as a string while an actual operation 
// would be good
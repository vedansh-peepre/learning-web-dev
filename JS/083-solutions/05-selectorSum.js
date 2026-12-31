// You are working on a function that should sum all numbers in an array until it encounters a negative number. Write a function that performs this summation.

arr = [12, 4, 6, 545, -6, 32, 4, 21, -121, 254, -4]

function selectSum(a) {
    let sum = 0;
    for (const elem of a) {
        if (elem>=0){
            sum += elem;    
        }
        else{
            break; // calculates only until it encounters a negative no.
        }
    }

    return sum
}

console.log(selectSum(arr))

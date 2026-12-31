// The Double Trouble: You are tasked with writing a function that doubles each element in an array. However, there's a catch: if the array contains consecutive duplicate elements, only double one of them.

let nums = [2, 5, 2, 4, 1, 3, 3]

function double(arr) {
    let result = []
    for (let i = 0; i < arr.length; i++) {
        if (i > 0 && arr[i] === arr[i - 1]) {
            continue //consecutive duplicate case
        }
        result.push(arr[i] * 2)
    }

    return result
}

console.log(double(nums));
// console.log(nums);


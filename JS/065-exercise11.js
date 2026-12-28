// WAP to calulate factorial using reduce and loops
// and, i'll write one using recursion as welll

// USING LOOPS
const loop_fact = a =>{
    let result = 1
    for (i=2; i<=a; i++){
        result *= i
    }
    return result
}

// USING REDUCE
const reduce_fact = a =>{
    let arr = []
    for (i=1; i<=a; i++){
        arr.push(i)
    }
    // console.log(arr)
    return arr.reduce((x,y) =>{
        return x*y
    })
}

// USING RECURSION
const recur_fact = a =>{
    if (a>1){
        return a * recur_fact(a-1)
    }
    else{
        return 1
    }
}

console.log(reduce_fact(4))
console.log(loop_fact(5))
console.log(recur_fact(6))


// SOLUTION
// the solution uses the from() method of ARRAYS, the one on top is also correct, it's just that this is more efficient

const facSol = num =>{
    let arr = Array.from(Array(num+1).keys())
    arr = arr.slice(1)
    let res = arr.reduce((a,b) => a*b)
    return res
}

console.log(facSol(5))
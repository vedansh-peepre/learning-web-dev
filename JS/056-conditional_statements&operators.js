console.log("konnichiwa, sekai")

let age = 0;

// if else-if ladder
if(age>18){
    console.log("You can drive");
}

else if(age==0){
    console.log("You kiddin' me or what?!")
}

else{
    console.log("You can't drive");
}

/*
This is a multiline comment
hehehehehehehehhe
*/

console.log("")
console.log("Operators in JS:")
console.log("   arithmetic operators: +,-,*,/,**,%   (all the same)")
console.log("   logical operators: && (and), || (or)")
console.log("   more: ==(value equal to), !=(value not equal to), ===(value and type equal to*), !==(value and type not equal to*)")
console.log("")
console.log("* -> in JS, the value of '3' and 3 are equal despite being int and str, but their type varies")


// use of ternary / turnary operator for a shorthand of conditional statement
let p=5
let q=8
let r = p > q ? (p / q) : (q / p)
console.log("")
console.log(r)

/*
shorthand for :

if (p > q){
    let r = p / q;
}

else{
    let r = q / p;
}
*/
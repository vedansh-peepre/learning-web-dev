// Write a Simple interest calculator using Java Script
const SI = (p,r,t) => {
    let interest = (p*r*t)/100
    let amt = (p + interest)
    return interest
}

console.log(SI(15000, 5, 3));

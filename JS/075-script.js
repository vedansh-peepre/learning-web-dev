console.log("Let's study callback and promises");

// ASYNC NATURE
// console.log('Hey iam a log');

// setTimeout(() => {
//     console.log('Imma timeout log');
// }, 2000);

// setTimeout(() => {
//     console.log('Once the script runs, it starts running the time objects -- this would print before the 2sec interval one');
// }, 0);

// console.log('I was actually after the timeout, or am i?');



// CALLBACK
// const fn = () =>{
//     console.log('The load was successful');
// }

// const callback = (arg, fn) =>{
//     console.log(arg);
//     fn() // calling the function that we'll pass
// } // created keeping loadscript in mind

// const loadScript = (src, callback) =>{
//     let sc = document.createElement("script")
//     sc.src = src
//     sc.onload = callback("Vedansh", fn)
//     document.head.append(sc)
// }

// loadScript("https://cdnjs.cloudflare.com/ajax/libs/prism/9000.0.1/prism.min.js", callback)




// PROMISES
// promises has two aspects - resolve, reject

let prom1 = new Promise((resolve, reject) => {
    let a = Math.random()
    console.log(a);
    if (a < 0.5) {
        reject("The random no. was not supporting youy")
    }

    else {
        setTimeout(() => {
            console.log('timeout finished');
            resolve("resolved with great stars")
        }, 2000);
    }
})

let prom2 = new Promise((resolve, reject) => {
    let a = Math.random()
    console.log(a);
    if (a < 0.5) {
        reject("The random no. was not supporting youy 2")
    }

    else {
        setTimeout(() => {
            console.log('timeout finished 2');
            resolve("resolved with great stars 2")
        }, 1000);
    }
})

// prom1.then((a)=>{
//     console.log(a);
// }).catch(err =>{
//     console.log(err);
// })

// let prom3 = Promise.all([prom1, prom2])
let prom3 = Promise.allSettled([prom1, prom2])
// let prom3 = Promise.race([prom1, prom2])
// let prom3 = Promise.any([prom1, prom2])
// let prom3 = Promise.all([prom1, prom2])

prom3.then((a) => {
    console.log(a);
}).catch(err => {
    console.log(err);
})
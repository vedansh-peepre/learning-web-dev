console.log('The backend is running');

// function getData() {
//     // simulating getting data from the server
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("The ticket has been resolved")
//         }, 2500);
//     })
// }

// console.log('Installing modules');

// console.log("Setup env")

// console.log('Downloading data');
// let data = getData() // called,but it'll take some time to load, we want next (some) code to execute when this is fulfilled

// method 1- use then-catch [the promise handler]
// data.then((v) =>{
//     console.log(data);
//     console.log('processing data');
//     console.log('task 2'); 
// })

// method 2- use async await

async function getData() {
    // simulating getting data from the server
    let x = await fetch('https://jsonplaceholder.typicode.com/todos/1') //kuch fetch karega, but karne me time jayega so we added await

    let data = await x.json() // this'll parse fetch into a json, which'll take time so await

    return data
}


async function main() { // await will work inside this async fn [doubt]
    console.log('Installing modules');
    
    console.log("Setup env")

    console.log('Downloading data');

    let data = await getData() // then, it'll wait for the it to execute, then continue
    console.log(data);
    
    console.log('processing data');
    
    console.log('task 2');
}

main() //means wait kar, phir dataExec func ko execute kar
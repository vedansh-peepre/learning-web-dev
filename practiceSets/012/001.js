// Write a Javascript program to print the following after 2 second delay-
// Hello
// World

words = ['Hwllo', 'world']

async function print(what) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(console.log(what))
        }, 2000);
    })
}

(async function () {
    for (const element of words) {
        await print(element)

    }
})() // IIFE
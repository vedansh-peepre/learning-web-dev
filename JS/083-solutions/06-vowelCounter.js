// You need to create a function that counts the number of vowels in a given string. Consider both uppercase and lowercase vowels.

// let word = "Experiamus"
// let word = "TanjiRO"
let word = "Onomatopoeia"

function vowCount(string) {
    let count = 0
    const  vowels = "aeiou"
    for (let i=0; i<string.length; i++){
        if (vowels.includes(string[i].toLowerCase())){
            count += 1
        }
    }

    return count
}

console.log(vowCount(word))
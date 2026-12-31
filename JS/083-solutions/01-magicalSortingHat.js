// The Magical Sorting Hat: Imagine you are creating a magical sorting hat for a wizard school. Implement a JavaScript function that takes an array of student names and assigns them to one of the four houses(Gryffindor(length less than 6), Hufflepuff(length less than 8), Ravenclaw(length less than 12), or Slytherin(length greater than or equal to 12)) based on the length of their names.
const names = ['manav', 'priya', 'ranganathan', 'thibhuvannath', 'harry', 'vedansh', 'shubh', 'ali', 'hamza', 'keshavi', 'kunjanath', 'waitTillMyFatherHearsAboutThis']


function hat(arr){
    obj = {}
    arr.forEach(element => {
        if (element.length < 6){
            obj[element] = 'Gryffindor'
        }
        else if (element.length < 8){
            obj[element] = 'Hufflepuff'
        }
        else if (element.length < 12){
            obj[element] = 'Ravenclaw'
        }
        else{
            obj[element] = 'Slytherin'
        }
    });

    return obj
}

houseData = hat(names)
console.log(houseData);

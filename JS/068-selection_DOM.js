console.log("Hey vedansh")

// let boxes = document.getElementsByClassName("box")
// console.log(boxes)
// boxes[0].style.backgroundColor = 'red'

// document.getElementById("bigdiff").style.backgroundColor = 'yellow'

// document.querySelector('.box').style.backgroundColor = 'magenta' //note that this only selects the first instance of the elem/class (and it used css selector)
// document.querySelector('div').style.border = '10px solid black' //note that this selected the element

// console.log(document.querySelectorAll('.box')).style.backgroundColor = 'yellow'  NOTE THAT THIS WON'T WORK
// document.querySelectorAll('.box').forEach(e => {
//     e.style.backgroundColor = 'yellow'
// })

// by tag name
// console.log(document.getElementsByTagName('div'))


//// matches, closest and contains
e = document.getElementsByClassName('box')
console.log(e)

console.log(e[2].matches('#bigdiff')) //returns true - means e[2] has id bigdiff

console.log(e[2].closest('.container')) //returns the container -- here, it searches for the ancestors and if any ancestor has class container, it'll return it

console.log(document.querySelector('.container').contains(e[1])) //returns true --- since our container contains the boxes (also returns true if the supply the element itself)
// NOTE that we've to supply the actual node in the contains for it to work, class name won't suffice
console.log(document.querySelector('.container').contains(document.querySelector('.box'))) //this is the classic way

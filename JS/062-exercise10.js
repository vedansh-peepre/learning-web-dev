/* Create a business name generator by combining list of adjectives and shop name and another word


Adjectives:
Crazy 
Amazing
Fire 

Shop Name:
Engine
Foods
Garments

Another Word:
Bros
Limited
Hub

*/

const adj_gen = () => {
    r = Math.random()
    if (r < 1 / 3) {
        return "Crazy"
    }

    else if (r < 2 / 3) {
        return "Amazing"
    }

    else {
        return "Fire"
    }
}

const shop_gen = () => {
    r = Math.random()
    if (r < 1 / 3) {
        return "Engine"
    }

    else if (r < 2 / 3) {
        return "Foods"
    }

    else {
        return "Garments"
    }
}

const another_gen = () => {
    r = Math.random()
    if (r < 1 / 3) {
        return "Bros"
    }

    else if (r < 2 / 3) {
        return "Limited"
    }

    else {
        return "Hub"
    }
}

console.log(adj_gen(), shop_gen(), another_gen())


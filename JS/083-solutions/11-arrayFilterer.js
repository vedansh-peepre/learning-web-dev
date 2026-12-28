// You are building a search feature for your e-commerce site. Write a function named filterProducts that takes an array of product objects and a filter criterion. The function should return a new array containing only the products that match the filter criterion.

let items = [
    { id: 'shoe', price: 5000, rating: 4.2 },
    { id: 'shirt', price: 1000, rating: 3.8 },
    { id: 'watch', price: 2000, rating: 4.7 },
    { id: 'trunk', price: 10000, rating: 5 }
]


const filter = (arr, basis, opr, val) => {
    // array, filter categoty, less-than / greater-thatn / is, value

    let filArr = [];
    // let oprFil = greaterThan() ? opr == 'gt' : smallerThan();

    // for product category [id]
    if (basis == 'id') { //then assume opr == 'is'        
        for (let i = 0; i < arr.length; i++) {
            if (val == arr[i]['id']) {
                filArr.push(arr[i])
            }
        }
    }
    
    // for price
    if (basis == 'price'){
        
        //cases - price less than or greater than
        if (opr == 'gt'){
            for (let i = 0; i < arr.length; i++) {
                if (arr[i]['price'] >= val) {
                    filArr.push(arr[i])
                }
            }
        }
        
        if (opr == 'lt'){
            for (let i = 0; i < arr.length; i++) {
                if (arr[i]['price'] <= val) {
                    filArr.push(arr[i])
                }
            }
        }
    
    }
    
    // for rating
    if (basis == 'rating'){
        
        //cases - price less than or greater than
        if (opr == 'gt'){
            for (let i = 0; i < arr.length; i++) {
                if (arr[i]['rating'] >= val) {
                    filArr.push(arr[i])
                }
            }
        }
        
        if (opr == 'lt'){
            for (let i = 0; i < arr.length; i++) {
                if (arr[i]['rating'] <= val) {
                    filArr.push(arr[i])
                }
            }
        }
    
    }
    
    




    return filArr

}

console.log(filter(items, 'id', 'is', 'shoe'));
console.log(filter(items, 'price', 'lt', 5000));
console.log(filter(items, 'rating', 'gt', 4.5));
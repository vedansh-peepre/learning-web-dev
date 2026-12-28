let s = "leviosa"

function reverse(str){
    // const rev;
    for (let i = str.length-1; i >= 0; i--) {
        str+=str[i]        
    }
    return str
}

const rev = reverse(s)
console.log(rev);
console.log('worked!!!');

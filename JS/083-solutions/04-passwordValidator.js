// The Password Validator: You are building a password validation feature. Create a function that checks if a given password meets the following criteria: at least 8 characters long, contains both uppercase and lowercase letters, and includes at least one digit.

const pass = "rhsjafgA01"

function validator(p) {
    let len = up = low = dig = false
    if (p.length >= 8) {
        len = true
    }

    for (let i = 0; i < p.length; i++) {
        if (!isNaN(p[i] * 1)) {
            dig = true
        }
        //if(p[i] == p[i].toUpperCase()){
        //    up = true
        //}
        //if(p[i] == p[i].toLowerCase()){
        //    low = true
        //}
    //} --- did this mistake initially, i should check for the upper lower conditions only if it is not a digit
        else {
            if (p[i] == p[i].toUpperCase()) {
                up = true
            }
            if (p[i] == p[i].toLowerCase()) {
                low = true
            }
        }
    }

    if (len && up && low && dig) {
        return "valid password"
    }
    else {
        return "invalid password"
    }
}

console.log(validator(pass))
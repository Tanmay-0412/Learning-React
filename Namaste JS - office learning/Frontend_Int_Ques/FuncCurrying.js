let multiply =  function (x,y){
    console.log(x*y)
}

// let multiplyByTwo =  function (y){    
//     let x = 2
//     console.log(x*y)
// }
// below declaration describes the above function

let multiplyByTwo = multiply.bind(this,2)
multiplyByTwo(5)  

// let multiplyByTwo = multiply.bind(this,2,3)
// multiplyByTwo(5)  
//if passed two arguments it will ignore the 5

let multiplyNoArgs = multiply.bind(this)
multiplyNoArgs(2,3)  

let multiplyByThree = multiply.bind(this,3)
multiplyByThree(5)

//--------------------------------

let multiply2= function (x){
    return function(y){
        console.log(x*y)
    }
}

let multiplyby2 = multiply2(2)
multiplyby2(3)



//---

function add(a){
    return function(b){
        return a+b
    }
}

const addTwo =add(5)
console.log("Addition :- ",addTwo(4))
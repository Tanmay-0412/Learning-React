// function x(){                               ------> x is the Callback Function
//     console.log('Namaste')
// }

// function y(x){                             ------> y is the Higher Order Function
//     x()
//     console.log("Javascript")
// }

// y(x)

//--------------------------------------------------------------------------

// const arr =[3,1,2,4]

// const calculateArea = function(radius){
//     let output = []
//     for(i=0;i < arr.length; i++){
//         output.push(Math.PI * radius[i] * radius[i])
//     }
//     return output
// }

// console.log(calculateArea(arr))


// const calculateCircumference = function(radius){
//     let output = []
//     for(i=0;i < arr.length; i++){
//         output.push(2 * Math.PI * radius[i])
//     }
//     return output
// }

// console.log(calculateCircumference(arr))

// const calculateDiameter = function(radius){
//     let output = []
//     for(i=0;i < arr.length; i++){
//         output.push(2 * radius[i])
//     }
//     return output
// }

// console.log(calculateDiameter(arr))


//--------------------------------------------------------------------------
// Otpimized Code

// const arr =[3,1,2,4]

// function Area(radius){
//     return Math.PI * radius * radius
// }

// function Circumference(radius){
//     return Math.PI *radius * radius
// }

// function Diameter(radius){
//     return Math.PI * radius * radius
// }

// const calculate = function (radius,logic){
//     let output =[]
//     for(i=0;i<arr.length;i++){
//         output.push(logic(radius[i]))
//     }
//     return output
// }

// console.log(calculate(arr,Area))
// console.log(calculate(arr,Circumference))
// console.log(calculate(arr,Diameter))

//--------------------------------------------------------------------------
// Introduction to Map function

const arr =[3,1,2,4]

function Area(radius){
    return Math.PI * radius * radius
}

const calculate = function (radius,logic){
    let output =[]
    for(i=0;i<arr.length;i++){
        output.push(logic(radius[i]))
    }
    return output
}

console.log(arr.map(Area))
console.log(calculate(arr,Area))
// console.log(arr.calculate(Area))
// Array.prototype.calculate  --> Prototype and Prototypal Inheritance
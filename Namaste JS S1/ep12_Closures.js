// function x(){
//     var a=7
//     function y(){
//         console.log(a)
//     }
//     a = 100
//     return y;   // returns the function
// }
// var z = x()
// console.log(z)
// z()   // A closure was returned  -- A function along with the lexical scope that was returned 

// function z(){
// function x(){
//     var a=7
//     function y(){
//         console.log(a)
//     }
//     a = 100
//     y();  
// }
//     x()
// }
// z()

//---------------------------
// Crazy JS Interview -- Closures

function outest(){
    var c = 20
    function outer(b){
    function inner(){
        console.log(a, b, c)
    }
    // let a=10
    return inner
    }
    return outer
}
var a = 100
var close = (outest ()("helloworld"))
close()


function counter(){
var count = 0

 return function incrementCounter(){
    count++
    console.log(count)
}
 
}
var counter1 = counter()
counter1()
counter1()
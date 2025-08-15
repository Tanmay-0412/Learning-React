// function x(){
//     // var i = 1
//     for(let i=1; i<=5; i++){
//     setTimeout(function (){
//         console.log(i)
//     }, i*1000)
// }
//     console.log("Namate Javascript !!")
// }

// x()


// with var 

function x(){
    
    for (var i=1; i<=5; i++){
        function close(x){
        setTimeout(() => {
            console.log(x)
        }, x * 1000);
    }
    close(i)
    }
    console.log("Namaste JS !!")
}

x()

setTimeout(() => {
    
}, timeout);
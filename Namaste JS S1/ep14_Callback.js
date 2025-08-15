// Callback functions

// setTimeout(() => {
//     console.log("timer")
// },3000);

// function x(y){
//     console.log('x called')
//     y()
// }

// x(function y(){
//     console.log('y called')
// }
// )


// Event Listeners
function attachEventListeners(){
let count=0
document.getElementById("clickMe")
.addEventListener("click",function xyz(){
        console.log("button clicked", ++count)
})
}

attachEventListeners()
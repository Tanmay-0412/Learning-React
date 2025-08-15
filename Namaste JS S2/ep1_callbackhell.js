console.log("Namaste")

setTimeout(function (){
    console.log("Javascript")
},5000)

console.log("Season 2")

// Ecomm website to buy something
// Understanding the Callback Hell

const cart = ["shoes","pants","kurtas"]

api.createOrder(cart, function (){

    api.proceedToPayment(function (){

            api.showOrderSummary(function (){

                    api.updateWallet()
                })
            })
        })




// Dependency of functions

// Create Order
// Payment
// Order page
// Update Wallet


//The issues which we face using callbacks are :-
// a) Callback hell : In this case we come across the situation where a callback function is called within a another function or a callback function.
// Simply like like a nested functions. Functions are dependent here. It occur a failure if a dependancy function fails or can have dealy.
// b) Inversion of Control :- Providing constol or responsibility of a callback function to another function.
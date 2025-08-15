// lets take an example of building an ecomm website 

// const cart = ["shoes","pants","kurtas"]

// createOrder(cart)  // generates an orderId

// proceedToPayment(orderId)  // needs an orderId

// createOrder(cart, function (orderId){
//     proceedToPayment(orderId)
// } ); // orderId

// // Handle the kind of IOC(inversion of control) situation

// const promise = createOrder(cart)
// //promise = object with a data {data:value}

// promise.then(function (orderId){
//     proceedToPayment(orderId)
// })


// a Promoise is nothing but an empty object with a data: value in it
// data:value will hold what gets return from createOrder api


const getUsers = "https://api.escuelajs.co/api/v1/users"

const user = fetch(getUsers)
console.log(user)

user.then(function (data){
    console.log(data)
})


// to solve the callback hell 

createOrder(cart ,function (orderId){
    proceedToPayment(orderId , function (paymentInfo){
        showOrderSummary(paymentInfo,function (){
                    updateWallet()
            })
        })
    })


// Promise chaning

createOrder(cart)
.then( function (){
    proceedToPayment(orderId)
})
.then( function (){
    showOrderSummary(paymentInfo)
})
.then ( function (){
    updateWallet()
})

// Some developer use Arrow functions - for better readability

createOrder(cart)
.then( orderId => proceedToPayment(orderId))
.then( paymentInfo => showOrderSummary(paymentInfo))
.then (summaryId => updateWallet(summaryId))


// a promise provides a guarantee and trust 


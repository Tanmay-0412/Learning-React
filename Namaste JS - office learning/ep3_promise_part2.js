// promise Chaining
// Creating a Promise

const cart = ["shoes", "pants", "kurtas"]

// Consumer part of the Promises
const promise = createOrder(cart)  // orderId
console.log(promise)

promise.then(function (orderId){
    //proceedToPayment(orderId)  //paymentInfo
    console.log(promise)
    console.log(orderId)
})
.catch(function (err){
    console.log(err.message)
})


// Producer part of the Promises
function createOrder(cart){

    // new is a keyword and Promise is a constructor 
    const pr = new Promise( function(resolve,reject){
            // logic to createOrder
            // validate the cart 
            // make an APi call to create order and generate the orderId
            // success : to return an orderId and failure : to throw an error

            if(!validateCart(cart)){
                const err= new Error("Cart is not valid")
                reject(err)
            }

            // logic to createOrder

            // const orderId = DBcall.getOrderId() --> calling to database and returning a orderId
            const orderId = "12345"
            if(orderId){
                setTimeout(()=> resolve(orderId),5000)
            }

    })
    return pr
}

function validateCart(cart){
    return false
}

// resolve and reject are the functions 
// jS promise has two cases either it resolves the promise or rejects the promise

//------------------------------------------------------------------------------------


createOrder(cart)
.then(function (orderId){
    // console.log(promise)
    console.log(orderId)
    return orderId
})
.then(function (orderId){
    return proceedToPayment(orderId)
})
.then(function (paymentInfo){
    console.log(paymentInfo)
})
.catch((err) =>{
    console.log(err.message)
})
.then(function (orderId){
    console.log("No matter what happens, I will definetly be called !!")
})


function proceedToPayment(orderId){
    return new Promise(function (resolve,reject){
        resolve("Payment Successful")
    })
}


// A scenario where validateCart function fails but we need to proceedToPayment

// createOrder(cart)
// .then(function (orderId){
//     // console.log(promise)
//     console.log(orderId)
//     return orderId
// })
// .catch((err) =>{
//     console.log(err.message)
// })
// .then(function (orderId){
//     return proceedToPayment(orderId)
// })
// .then(function (paymentInfo){
//     console.log(paymentInfo)
// })

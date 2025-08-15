// Homework - Promise Chaining  --- createOrder, proceedToPayment, showOrderSummary, updateWalletBalance

const cart = ["shoes","pants","kurtas"]

// Consuminmg a Promise

createOrder(cart)
.then(function (orderId){
    console.log("orderId:",orderId)
    return orderId
})
.catch( err => console.log(err.message))
.then(function (orderId){
    return proceedToPayment(orderId)
})
.then(function (paymentInfo){
    console.log(paymentInfo)
    return paymentInfo.paymentRefId
})
.then((paymentRefId)=> {
    console.log("payId :",paymentRefId)
    return showOrderSummary()
})
.then(function (summaryInfo){
    console.log(summaryInfo)
    return updateWalletBalance()
})
.then(function (updateInfo){
    console.log(updateInfo)
})  



// Producer of Promise

function createOrder(){
    const pr = new Promise(function (resolve,reject){
        if(!validateCart){
            console.log("cart is not valid")
        }
        const orderId="12345"
        if(orderId){
            setTimeout(()=> resolve(orderId),1000)  
        } 
    })
    return pr
}


function validateCart(){
    return true
}

function proceedToPayment(){
    return new Promise(function (resolve,reject){
        const paymentRefId = "#789"
        setTimeout(() => { resolve({ paymentInfo :"Payment Successful",paymentRefId}) },2000);  
    })
}

function showOrderSummary(){
    return new Promise(function (resolve,reject){
        setTimeout(()=> {resolve('Order purchase successful !!') , 3000})
    })
}

function updateWalletBalance(){
    return new Promise(function (resolve,reject){
        setTimeout(()=> resolve('Wallet updated !'),4000)
    })
}


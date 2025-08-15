// Promise Apis ---> promise.all , promise.allSetteled , promise.race , promise.any

const p1= new Promise((resolve,reject) => {
    // setTimeout(()=> resolve("p1 Success"),4000)
    setTimeout(()=> reject("p1 Fails"),3000)
})

const p2= new Promise((resolve,reject) => {
    // setTimeout(()=> resolve("p2 Success"),5000)
    setTimeout(()=> reject("p2 Fails"),1000)
})

const p3= new Promise((resolve,reject) => {
    // setTimeout(()=> resolve("p3 Success"),2000)
    setTimeout(()=> reject("p3 Fail"),2000)
})

// -------------------------------------------------------------------
// Promise.all  --  Waits for all resolved promises , If one Promise fails it throws an error

// Promise.all([p1,p2,p3]) .then(res => {
//     console.log(res)
// })
// .catch((err) => 
//     console.error(err))

// Handling the errors is important so we would not have Uncaught errors in our console
// uncaught error -- means you haven't handled the error

// ----------------------------------------------------------------------
// Promise.allSettled  -- Irrespective any promise succeeds or fails, it provides the result of all promises
// It will return an object with status : fulfilled or rejected and a value : P1 Success or reason : P3 fails

Promise.allSettled([p1,p2,p3]).then(res =>{
    console.log(res)
})

// ------------------------------------------------------------------------
// Promise.race  -- The first settled promise whether it is sucess or failure it will return the result

// Promise.race([p1,p2,p3]).then((res)=>{
//     console.log(res)
// }).catch((err)=>{
//     console.error(err)
// })

// ------------------------------------------------------------
// Promise.any -- It will wait for the first settled success, first resolved promise

Promise.any([p1,p2,p3]).then((res)=>{
    console.log(res)
})
.catch((err)=>{
    console.error(err)
    console.log(err.errors)   // --> returns the array of error
})
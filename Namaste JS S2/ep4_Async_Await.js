// ---------------------------------------------------------------------------
// Returning a value

// async function getData() {
//     return "Namaste"
// }

// const dataPromise = getData()
// console.log(dataPromise)

// dataPromise.then((res)=> console.log(res))

// ---------------------------------------------------------------------------
// Returning a Actual promise

// const p = new Promise((resolve, reject)=>{
//     resolve(" Promise resolved value !! ")
// })

// async function getData() {
//     return p    
// }
// const dataPromise = getData()
// console.log(dataPromise)
// dataPromise.then((res)=> console.log(res))


// --------------------------------------------------------------
// Async and await combo is used to handle the promise

const p1 = new Promise((resolve, reject)=>{
    setTimeout(()=> resolve(" Promise resolved value !! "),10000)
})

const p2 = new Promise((resolve, reject)=>{
    setTimeout(()=> resolve(" Promise resolved value !! "),20000)
})

async function handlePromise(){
    // JS Engine was waiting for promise to be resolved  -- it appears to be waiting
    console.log("Hello world !!")
    
    const val = await p1;    // waits for 10 secs     
    console.log("Namaste JavaScript 1")
    console.log(val)

    const val2 = await p2;    // waits for 5 secs
    console.log("Namaste JavaScript 2")
    console.log(val2)

    // For 10 secs val1 and va12 both are running pararelly  
}

handlePromise()

// function getData(){
//     //JS Engine will not wait for the promise to be resolved  
//     // -- Namaste JavaScript is printed first and when promise get settled it gets returned 
//     p.then((res => console.log(res)))
//     console.log("Namaste JavaScript")
// }

// getData()


//---------------------------------------------------------------------------------

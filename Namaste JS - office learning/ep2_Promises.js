// Consuming a Promise :

const getUser = fetch("https://api.escuelajs.co/api/v1/users")
// fetch returns a promise
console.log(getUser)

getUser.then((data)=>{
    console.log(data)
})

// Recap of the Promises 

// Promise generates the trust because it stores the data:value object that resolve the just once, we can only have three states of promises - pending, fulfilled and rejected

// While using a callbck - IOC creates a problem
// In promise we attach handlers to promise object rather than passing the callback function to another function

// Promise is immutable. It cannot be altered

// promise object has three properties - Prototype, Promisestate and PromiseResult
// Def :- A promise is an object representing an eventual completion or failure of asynchronous operation.

// To handle Callback situation we can use Promise Chaining 
// you must Return the data 
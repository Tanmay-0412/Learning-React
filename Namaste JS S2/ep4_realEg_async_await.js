// fetch --> returns a promise

// const Api_URL= "https://api.github.com/users/Tanmay-0412"
const Api_URL= "https://invalid/random/url"

// async function handlePromise(){
//         const data = await fetch(Api_URL)
//         const jsonValue = await data.json()
//         console.log(jsonValue)

//         console.log("Namaste JavaScript")

//         // fetch() => Response.json() => result/value 
//         // Response is an object
// } 

// handlePromise()


//--------------------------------------------------------------------------
// try and catch 

async function handlePromise(){

        try{    
        const data = await fetch(Api_URL)
        const jsonValue = await data.json()
        console.log(jsonValue)
        }
        catch(err){
                console.log(err)
        }
} 

handlePromise()
.catch((err)=>{
        console.log(err)
})



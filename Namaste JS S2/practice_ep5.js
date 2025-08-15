// Promise Apis

const p1= new Promise((resolve,reject) => {
    // setTimeout(()=> resolve("p1 Sucesss"), 3000)
    setTimeout(()=> reject("p1 Fail"), 3000)
})

const p2= new Promise((resolve,reject) => {
    setTimeout(()=> resolve("p2 Sucesss"),5000)
})

const p3= new Promise((resolve,reject)=>{
    setTimeout(()=> resolve("p3 Sucesss"),9000)
})

Promise.any([p1,p2,p3])
.then((res)=> console.log(res))
.catch((err)=> console.error(err))
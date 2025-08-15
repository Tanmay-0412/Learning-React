const users = [
    {firstname:'akshay',lastname:'saini',age:'26'},
    {firstname:'donald',lastname:'trump',age:'74'},
    {firstname:'elon',lastname:'musk',age:'50'},
    {firstname:'deepika',lastname:'padukone',age:'26'},
    ]
    
// list of full names of users

const Fnames = (x)=>{
    let fullname =[]
    for(i=0;i<users.length;i++){
        fullname.push(x[i].firstname + " " + x[i].lastname)
    }
    return fullname
}

console.log(Fnames(users))

const Fullnames = users.map((x)=> x.firstname + " " + x.lastname)
console.log(Fullnames)


// List out the ages and find users with same age

const listAge = users.reduce(function (acc,curr){
    if(acc[curr.age]){
        acc[curr.age] = ++acc[curr.age]
    }
    else{
        acc[curr.age] = 1
    }
    return acc
},{})

console.log(listAge)


// List Firstname of the users whose age is below 30

const lessthan30= (x)=>{
    const result=[]
    for(i=0;i<users.length;i++){
        if(x[i].age < 30){
            result.push(x[i].firstname)
        }
    }
    return result
}

console.log(lessthan30(users))

const output1 = users.filter((x)=> x.age < 30 )
console.log(output1)

const output2= output1.map((x)=> x.firstname)
console.log(output2)


// Chaining the filter and map together
const findAge = users.filter((x)=> x.age < 30).map((x)=> x.firstname)
console.log(findAge)



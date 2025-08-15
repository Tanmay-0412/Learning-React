//---------------------------------------------
// Map Function 
const arr=[5,1,3,2,6]

function double(x){
    return 2*x
}
function triple(x){
    return x*3
}
function binary(x){
    return x.toString(2)
}

console.log(arr.map(double))
console.log(arr.map(triple))
console.log(arr.map(binary))


// Another ways to write Map function 
console.log(arr.map(function binary(x){
    return x.toString(2)
}))

console.log(arr.map((x)=> x.toString(2)))


//---------------------------------------------
// Filter Function

const arr2= [5,1,3,2,6]

function isOdd(x){
    return x%2
}
function isEven(x){
    return x%2==0
}

console.log(arr.filter(isOdd))
console.log(arr.filter(isEven))
console.log(arr.filter((x)=> x>4))

//---------------------------------------------
// Reduce Function

const arr3 =[ 5,1,3,2,6]

function Findsum(x){
    let total = 0
    for(i=0;i<arr3.length;i++){
        total = total + x[i]
    }
    return total
}

console.log(Findsum(arr3))

function Findmax(arr3){
    let max=0
    for(i=0;i<=arr3.length;i++){
        if(max<arr3[i]){
            max=arr3[i]
        }
    }
    return max
}

console.log(Findmax(arr3))

const output = arr3.reduce(function (acc,curr){
    acc = acc + curr;
    return acc
}, 0)
console.log(output)
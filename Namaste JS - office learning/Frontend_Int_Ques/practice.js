let student = {
    name:"Tanmay",
    city:"Mumbai",
}

function getIntro (designation){
        console.log(this.name + " from " + this.city + " is a " + designation)
    }

let student2 ={
    name:"Kalpit",
    city:"Nagpur"
}

let student3 ={
    name:"Priyanka",
    city:"Pune"
}

let student4 ={
    name:"Ganesh",
    city:"Solapur"
}

// getIntro()
getIntro.call(student2,"React Developer")
getIntro.apply(student3,["Web Designer"])

let printFullName = getIntro.bind(student4,["Software Developer"])
console.log(printFullName)  // it returns a function -- 
printFullName()




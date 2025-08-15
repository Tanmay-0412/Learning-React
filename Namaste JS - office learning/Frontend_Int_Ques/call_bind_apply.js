// Call, Apply , Bind

let name1 = {
    firstname:"Tanmay",
    lastname:"Sawant",
    printFullName : function(){
        console.log(this.firstname + " " + this.lastname)
    }
}

name1.printFullName()

let name2 = {
    firstname : "Sachin",
    lastname : "Tendulkar"
}

// function brrowing - we can borrow functions from the other objects 
// and use it with the data of some other object
name1.printFullName.call(name2)
// name1.printFullName.call(ReferenceAgrumentObject)

//----------------------------------------------------------------
// Function when it is called repeatedly / repetitive , we can write that function globaly/ in global environment.

let name3 = {
    firstname:"Priyanka",
    lastname:"Nishad"
}

let name4 = {
    firstname:"Kalpit",
    lastname:"Roarane"
}

function getFullName(hometown,designation){
    console.log(this.firstname + " " + this.lastname + " - "+ designation + " from " + hometown)
}

getFullName.call(name3, "UttarPradesh", "Web Designer")
getFullName.call(name4, "Ratnagiri", "React Developer")
// getFullName.call(referenceObject, argument that can be passed to a function)

//---------------------------------------------------------
// Apply Method
getFullName.apply(name3, ["UttarPradesh", "Web Designer"])
// In apply you must pass the arguments in an array, In call you pass the arguments individually
// second argument as a array list


//---------------------------------------------------------
// Bind Method
let printName = getFullName.bind(name4, "Ratnagiri", "React Developer")
// bind returns a method -- function
// it provides a copy of the object which can be invoked later, In call it is directly being accessed
console.log(printName)   // ---> it is a function which can be invoked later
printName()


// Prototype and Prototypal Inheritance
var a = 10
let arr = ["Akshay","Aditiya"]
let object ={
    name :"Tanmay",
    city:"Mumbai",
    getIntro : function(){
        console.log(this.name + " from " + this.city)
    }
}

object.getIntro()

function fun(){
    //
}


// whenever you create a variable, array, object, function they get acess to some hidden properties and methods.
// These properties and method come via prototype.

// arr._proto_ --> an object is attached to that object which has access to all the properties and methods.      


// Prototype Chaining -- lastly it returns to be null
// Everything in Javascriprt is nothing but an object 

let object2={
    name:"Aditiya",
    city:"Hyderabad"
}

// never do this
object2.__proto__ = object
// object2 inherits from object
// If we execute --> object2.city it checks initially in the object2 and then in its parent that is object



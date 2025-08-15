"use strict"

// Below are the Circumtances of this :- 
// this in global space
// this inside a function
// this in strict mode - (this substitution)
// this value depends on how this is called (window)
// this inside a object's method
// call apply bind methods (sharing methods )
// this inside arrow function
// this inside nested arrow function 
// this inside DOM


// Global space = Global Environment -- top most layer

console.log(this)  // returns a global Object -- window , global
// Every JavaScript Runtime has a different global object

function x(){
    // the value depends on strict / non strict mode
    console.log(this)
}
// Inside the strict mode the value of this is undefined
// If the value of this keyword is undefined or null this keyword is replaced 
// with the global object only in the non-strict mode Because of the phenomenon know as this.substitution

x()  // undefined in strict mode
window.x() // window object


// this keyword inside a object's method
const obj ={
    a:10,
    x:function (){
        console.log(this)
        console.log(this.a)
    }
}
obj.x()    // value of this keyword is object 

const student= {
    name:"akshay",
    printname : function (){
        console.log(this)
        console.log(this.name)
    } 
}
student.printname()

const student2 = {
    name:"Deepika",
}

student.printname.call(student2)  // value of this student2
// override the value of the 
// call, bind and apply --> set the value of the new function  

// this inside a arrow function 

const obj1={
    a:10,
    x:function (){
        console.log(this)
    }
}

obj1.x()
// It behaves like enclosing lexical context  -> it is a global space
// Lexical means how its written inside the code
// It is enclosed into lexical context


const obj2={
    a:10,
    x:function (){  
        // enclosing lexical context -- refers to the obj2 where this is global object
        const y = ()=>{
            console.log(this)
        }
        y()
    }
}

obj2.x()

// the arrow function dont provide their own this binding.
// it retains the value of the this of enclosing lexical context

const z = () =>{
    console.log(this)
} 

z()


// this inside DOM elements  => reference to html element
// this keyword refers to that specific dom element 
// this inside the class , constructor  -- different meaning in class and constructor 



//-----------------------------------------------------------------------------
// Conclusion :
// 1. this is a keyword which refers to the window object when consoled in the global space or environment.
// 2. this keyword in a function is undefined when into strict mode and it returns a window object when in the non-strict mode. It depends on the function how it is invoked
// 3. this returns a object when called in a method. 
// When function is written inside the object it is called method.
// 4. While in the arrow function this is referred to the global object window.
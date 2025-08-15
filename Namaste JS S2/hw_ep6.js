"use strict"
// this keyword

// console.log(this)

// function x(){
//     console.log(this)
// }
// x()


// const obj ={
//     a:10,
//     x: function (){
//         console.log(this)
//         console.log(this.a)
//     }
// }
// obj.x()

const student ={
    name:'Akshay',
    printname:function x(){
        console.log(this)
        console.log(this.name)
    }
}

student.printname()


const student2 ={
    name:'Deepika'
}

student.printname.call(student2)
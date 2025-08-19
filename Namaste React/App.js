import React from "react"
import ReactDOM from "react-dom/client"
import { createRoot } from "react-dom/client"; 

{/* <div id="parent">
<div id="child">
    <h1></h1>
</div>
</div> */}
const head = document.getElementById("head")
head.innerHTML =" Hello World from JS !!"

//-------------------------------------------------------------------------
// Nested structure
const parent = React.createElement("div",
    {id:'parent'}, 
    [ React.createElement("div",{id:"child"}, 
        [ React.createElement("h1",{},"This is Namaste React 🚀"),React.createElement("h2",{},"Im a H2 tag") ]),
    React.createElement("div2",{id:"child"}, 
    [ React.createElement("h1",{},"Im a H1 tag"),React.createElement("h2",{},"Im a H2 tag") ])
    ])

const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(parent)


//-------------------------------------------------------------------------
// Normal structure 
// const heading = React.createElement("h1",{id:"heading"}, "Hello World from React !!")
// console.log(heading)  // returns a object
// const root = ReactDOM.createRoot(document.getElementById("root"))
// to take the object and convert it into the heading tag
// console.log(root)
// root.render(heading)

const description = React.createElement("p",{class:"desc"},"Thankyou Akshay Sir for Teaching me React !!")
const para = ReactDOM.createRoot(document.getElementById("desc"))
para.render(description)

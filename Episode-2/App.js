import React from "react";;
import ReactDOM from "react-dom/client";

const parent=React.createElement(
    "div",
    {id:"parent"},
    [React.createElement
    ("div", {id:"child"},
        [React.createElement("h1",{},"I am H1 Tagg!"),
         React.createElement("h2",{},"I am H2 Tag!")
        ]
    ),
    React.createElement
    ("div", {id:"child2"},
        [React.createElement("h1",{},"I am H1 Tag!"),
         React.createElement("h2",{},"I am H2 Tag!")
        ]
    )
]);

//JSX

const heading=React.createElement(
    "h1",
    {id:"heading",xyz:"abc"},
    "Hello world from ReactJs!"
);
console.log(parent); //object 
const root=ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);
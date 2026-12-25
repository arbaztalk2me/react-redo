import React from "react";;
import ReactDOM from "react-dom/client";

const h1Tag=React.createElement("h1",{"id":"heading"},"Hello World");
console.log(h1Tag);

// JSX ->(transpiled)-> React.createElement() -> HTML element via parcel - Babel
const jsxHeading=<h1 id="heading">Hello World</h1>;
console.log(jsxHeading);

// React Component
// class based component - OLD
// Functional component - NEW

//React Functional Component
const TitleComponent=()=>(
    <h1 id="heading">Title Component</h1>
)


//component composition - combining multiple components together
const HeadingComponent=()=>{
    return <div id="container">
                <TitleComponent/>
                <TitleComponent></TitleComponent>
                {TitleComponent()}
                <h1 id="heading">Functional Component</h1>
                <h2>Functional Component</h2>
            </div>
}


const root=ReactDOM.createRoot(document.getElementById("root"));
root.render(<HeadingComponent/>);
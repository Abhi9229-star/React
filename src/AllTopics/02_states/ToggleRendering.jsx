import React, { useState } from 'react'

function ToggleRendering() {
     const [toggle, setToggle] = useState("none")

     const HandleBtn  = () => {
        
        setToggle((prev)=> prev=="none"? "block":"none")

     }
  return (
    <>
   
    <button onClick={HandleBtn} >{toggle == "none" ? "Show" : "Hide"}</button>
    <br /> <br />

    <div id = "list" style={{backgroundColor: 'orange', color: "blue", padding: 20, display: toggle == "none" ? "none" : "block"}}>
        <h1>List Of Technology</h1>
        <ol>Html</ol>
        <ol>Css</ol>
        <ol>Javascript</ol>
        <ol>React</ol>
        <ol>Node</ol>
        <ol>MongoDb</ol>
        <ol>Sql</ol>
    </div>
    </>
  )
}

export default ToggleRendering
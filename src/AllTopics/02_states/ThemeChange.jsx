import React, { useState } from 'react'

function ThemeChange() {

    const [theme,setTheme] = useState("dark")

    const HandleTheme = () => {
        setTheme((prev)=> prev =="dark"? "light":"dark")

        document.body.style.backgroundColor = theme == "dark"? "black" : "white"
        document.body.style.color = theme == "dark"? "white" : "black"
        console.log("Theme changed");
        
    }
  return (
    <>
    
    <h1>Theme Change Task</h1>
    
    <button onClick={HandleTheme}>{theme}</button>
    </>
  )
}

export default ThemeChange
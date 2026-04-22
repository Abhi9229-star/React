import React from 'react'
import "../../index.css"
import Navbar from './Navbar'

const ReactCss = () => {
  return (
    <div>
        <h1>Learn css in react</h1>
        <div style={{backgroundColor : "red", color: "white"}}>style me using inline css</div>
        <section className='container'>Style me using global css</section>
        <Navbar/>
        <button className='font-bold text-xl'>style me using tailwind</button>
    </div>
  )
}

export default ReactCss
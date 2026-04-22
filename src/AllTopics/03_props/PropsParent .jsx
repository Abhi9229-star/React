import React, { useState } from 'react'
import PropsChild from './PropsChild'
import PropsChild2 from './PropsChild2'
import PropsChild3 from './PropsChild3'
function PropsParent () {
  let value1 = "Hello World"
  let value2 = [10,20,30]
  let value3 = {firstName  : "Abhishek"}
   const [data,setData] = useState("")

  function greet(val){
    console.log("Welcome",val);
    setData(`Welcome ${val}`)
  }
  

 
   
  return (
    <div>
        
       
        <h1> PropsParent </h1>
         <h1>{data}</h1>
        <hr />
        {/* Sending Multiple props */}
        <PropsChild value1 = {value1} value2 = {value2} value3 = {value3}/>
        {/* Sending Multiple data in single prop */}
        <hr />
        <PropsChild2 values = {{value1,value2,value3}}/>
        <hr />
        {/* Receive data from child to parent */}
       
        <PropsChild3 greet={greet}/>
        
        </div>
  )
}

export default PropsParent 
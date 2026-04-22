import React from 'react'

function PropsChild(props) {
  let {value1,value2,value3} = props
    
    
  return (
    <div>
       <h1> PropsChild</h1>
       <h1>Value 1 is  {value1}</h1>
       <h1>Value 2 is  {value2}</h1>
       <h1>Value 3 is  {value3.firstName}</h1>
       
        </div>
  )
}

export default PropsChild
import React from 'react'

function PropsChild2(props) {
    let {value1,value2,value3} = props.values
  return (
    <div>
        
       <h1> PropsChild2</h1>
        <h1>Value 1 are {value1}</h1>
        <h1>value 2 are {value2}</h1>
        <h1>Value 3 are {value3.firstName}</h1>
        </div>
  )
}

export default PropsChild2
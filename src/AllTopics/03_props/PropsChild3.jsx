import React from 'react'

function PropsChild3(props) {
    let {greet} = props
  return (
    <div>
        <h1>PropsChild3</h1>
        <button onClick={()=> greet("Parentt")}>SEND DATA</button>
    </div>
  )
}

export default PropsChild3
import React, { useState } from 'react'

const ErrorCounter = () => {
    const [count,setCount] = useState(0)

    if(count > 5){
        throw new Error("app crashed")
    }
  return (
    <div>
        <h1>Counter : {count}</h1>
        <button onClick={()=> setCount((prev)=> prev+1)}>incr</button>
        
    </div>
  )
}

export default ErrorCounter
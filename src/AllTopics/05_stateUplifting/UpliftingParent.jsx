import React, { useState } from 'react'
import UpliftingChildA from './UpliftingChildA'
import UpliftingChildB from './UpliftingChildB'

const UpliftingParent = () => {
    const [count,setCount] = useState(0);

    const increment = () => setCount((prev)=> prev+1)
  return (
    <div>
        <h1> Example of UpliftingParent Component</h1>
        <hr />
        <UpliftingChildA count = {count}/>
        <hr />
        <UpliftingChildB increment = {increment}/>
    </div>
  )
}

export default UpliftingParent
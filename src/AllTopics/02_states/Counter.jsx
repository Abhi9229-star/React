import React, { useState } from 'react'

function Counter() {
    const [state , setState] = useState(0)

    const HandleIncrement = () => {
        setState((prev)=> prev + 1)
    }
     const HandleDecrement = () => {
        setState((prev)=> prev > 0 ? prev-1 : 0)
    }

     const HandleReset = () => {
        setState(0)
    }
  return (
    <>
<h1>Counter : {state} </h1>
<button onClick={HandleIncrement}>Increment</button>
<br /> <br />
<button onClick={HandleDecrement} disabled = {state == 0? true : false}>Decrement</button> <br /> <br />
<button onClick={HandleReset}>Reset</button>

    </>
  )
}

export default Counter
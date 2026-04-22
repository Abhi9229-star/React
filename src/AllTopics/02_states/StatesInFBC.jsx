import React, { useState } from 'react'

function StatesInFBC() {
    const [data,setData] = useState("Hello everyone")
    const [cart,setCart] = useState("Add to cart")

    const HandleBtn = () => {
        setData("Byy Everyone ")
    }

    const HandleCart = () =>{
        setCart("Go to Cart")
    }
  return (
    <>
    
    <h1>{data}</h1>
    <button onClick={HandleBtn}>Update</button>

    <hr />
    <button onClick={HandleCart}>{cart}</button>
    
    </>
  )
}

export default StatesInFBC
import React from 'react'

const DrillingChild2 = ({str1,setData}) => {
  return (
    <div>
        <h1>DrillingChild2</h1>
        <h1>{str1}</h1>
        <button onClick={()=> setData("Hii Parent")}>Send Data</button>
    </div>
  )
}

export default DrillingChild2
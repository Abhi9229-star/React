import React from 'react'
import DrillingChild2 from './DrillingChild2'

const DrillingChild1 = ({str,setData}) => {
  return (
    <div>
        <h1>DrillingChild1</h1>
        
        <DrillingChild2 str1 = {str} setData = {setData}/>
    </div>
  )
}

export default DrillingChild1
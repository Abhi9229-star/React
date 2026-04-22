import React, { useState,useMemo, useCallback } from 'react'
import MemoChild from './MemoChild'

const MemoExample = () => {

    const [add, setAdd] = useState(0)
     const [sub, setSub] = useState(100)

     const HandleAdd = () => {
        setAdd((prev)=> prev +1)
     }

     const HandleSub = () => {
        setSub((prev)=> prev-1)
     }

     let multiply = useMemo(()=>{
        console.log("I am Multiply");
        return add*5

        

     },[add])

     const display = useCallback(()=>{
        console.log("I am display");
        

     },[])
  return (
    <div className='text-center p-5'>
       
         <h1 className='text-4xl font-bold mb-5'>MemoExample</h1>

         <article className='my-2'>
            Addition : {add}
            <button onClick={HandleAdd} className='ms-5 bg-gray-300 px-4 rounded'>Increment</button>
         </article>
          <article className='my-2'>
            Subtraxtion : {sub}
            <button onClick={HandleSub} className='ms-5 bg-gray-300 px-4 rounded'>Decrement</button>
         </article>
          <article className='my-2'>
            Multiply : {multiply}
           
         </article>

         <hr />
         <MemoChild display = {display}/>
      
    </div>
  )
}

export default MemoExample
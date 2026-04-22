import React, { useRef, useState } from 'react'
import { useEffect } from 'react'

const LifeCyckeInFbc = () => {
    const [count,setCount] = useState(0);
    const initialRef = useRef(true)

    useEffect(()=>{
        console.log("Component Mounted");
        return() => {
            console.log("Component Unmounted");
            
        }
        
    },[])

    useEffect(()=> {
        if(initialRef.current){
            initialRef.current = false
            return;
        }
        console.log("Component Updated");
        
    },[count])
  return (
     <div className="p-5">
                <h1 className = "text-center text-4xl">Learn Lifecycle of a Functional Component {count}</h1>
                <button onClick={()=> setCount((prev)=> prev+1)}>Increment</button>
                
            </div>
  )
}

export default LifeCyckeInFbc
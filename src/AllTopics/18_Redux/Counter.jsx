import React from 'react'
import { useSelector,useDispatch } from 'react-redux'
import { incre,decre,reset } from './ReduxCounter'

const Counter = () => {
  //! useSelector() is used to access redux's state and return it
 let count =  useSelector((state)=>{
   return state.counter;
    
  })

  const dispatch = useDispatch()
  return (
   
    <div className='text-center p-5'>
        <h1 className='text-4xl font-bold mb-5'>Counter : {count}</h1>
        <button onClick={()=> dispatch(incre(10))} className='px-10 bg-green-400 me-3'>Increment</button>
         <button onClick={()=> dispatch(decre(5))} className='px-10 bg-green-400 me-3'>Decrement</button>
          <button onClick={()=> dispatch(reset())} className='px-10 bg-green-400 me-3'>Reset</button>
    </div>
   )
  
}

export default Counter
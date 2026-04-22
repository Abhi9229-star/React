import React, { useEffect, useState } from 'react'
import Todo from './Todo'

const Todos = () => {
    const [allTodos, setAllTodos] = useState([])
  async  function getTodo(){
   try {
     let resp = await fetch("https://dummyjson.com/todos")
    let data = await resp.json()
    // console.log(data);
    setAllTodos(data.todos)

    
   } catch (error) {
    console.log(error.response);
    
   }
        

    }

    useEffect(()=> {
        getTodo();
    },[])
  return (
    <div>

<h1>All Todos</h1>
{allTodos.length === 0 ? <><p>No Todos Available</p></> : (<>

<section className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'>

    {allTodos.map((ele)=> {
        return(
           <Todo key={ele.id} ele = {ele}/>
        )
    })}
</section>



</>)}
    </div>
  )
}

export default Todos
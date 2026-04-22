import React from 'react'

const Todo = ({ele}) => {
  return (
    <div>

         <div  key = {ele.id} className='bg-zinc-200 m-2.5 p-2.5'>
                <h2 className={ele.completed ?`line-through` : ``}>{ele.todo}</h2>
            </div>
    </div>
  )
}

export default Todo
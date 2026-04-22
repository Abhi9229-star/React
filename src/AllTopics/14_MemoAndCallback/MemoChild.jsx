import React from 'react'

const MemoChild = (props) => {
    console.log("I am memo child component");
    const {display} = props
    console.log(display);
    
  return (
    <div>
          <h1 className='text-4xl font-bold mb-5'>MemoE Child Component</h1>
    </div>
  )
}

export default React.memo(MemoChild)
// React.memo is used to memoized to component until its props are changed
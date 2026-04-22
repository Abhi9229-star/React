import React from 'react'
import { useState } from 'react'
import { MyRoutes } from './CreateContextComp'
const ChildA = () => {
    const user = useState(MyRoutes)
  return (
    <div> hello {user}</div>
  )
}

export default ChildA
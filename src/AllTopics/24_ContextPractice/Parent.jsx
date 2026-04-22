import React from 'react'
import { MyRoutes } from './CreateContextComp'
import ChildA from './ChildA'
const Parent = () => {
    let user = "Abhishek"
  return (
    <MyRoutes.Provider value={user}>
        <ChildA/>
    </MyRoutes.Provider>
  )
}

export default Parent
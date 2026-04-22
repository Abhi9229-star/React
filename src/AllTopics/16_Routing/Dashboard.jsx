import React, { useState } from 'react'
import Home from './Home'
import About from './About'
import Nav from './Nav'

const Dashboard = () => {
    const [path,setPath] = useState("/")
  return (
    <div>
        <Nav setPath = {setPath}/>
        {path ==="/" && <Home/>}
          {path ==="/about" && <About/>}
    </div>
  )
}

export default Dashboard
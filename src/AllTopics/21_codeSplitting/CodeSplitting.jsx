import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { lazy,Suspense } from 'react'
// import Home from './Home'
// import Nav from './Nav'
// import About from './About'
const Home = lazy(()=> import("./Home"))
const About = lazy(()=> import("./About"))
const Nav = lazy(()=> import("./Nav"))

const CodeSplitting = () => {
  return (
    <BrowserRouter>
    <Suspense fallback = {<p className='text-5xl font-extrabold'>Loading...</p>}>
    <Nav/>
    <Routes>
        <Route path="/" element = {<Home/>}></Route>
        <Route path="/about" element = {<About/>}></Route>
    </Routes>
    </Suspense>
    </BrowserRouter>
  )
}

export default CodeSplitting
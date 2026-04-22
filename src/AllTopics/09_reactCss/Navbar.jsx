import React from 'react'
import style from "./Navbar.module.css"

const Navbar = () => {
  return (
    <nav className={style.navbar}>
        <figure>Navbar</figure>
        <button id = {style.loginBtn}>Login</button>
    </nav>
  )
}

export default Navbar
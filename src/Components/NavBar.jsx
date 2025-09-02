import React from 'react'
import { Link } from 'react-router-dom'
function NavBar() {
  return (
    <div style={{textAlign:"center"}}>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/user/register">Register</Link>
        <Link to="/gallery">Gallery</Link>
    </div>
  )
}

export default NavBar

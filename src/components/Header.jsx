import React from 'react'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import '../styles/App.css'
const Header = () => {
  const [menuOpen,setMenuOpen]=useState(false)
  return (
    <div>
        <div className="header">
            <div className="header-left">
                <p>Grama Mitra</p>
            </div>
            <div className='header-menu' onClick={()=>setMenuOpen(!menuOpen)}>
                ☰
            </div>
            <div className={`header-right ${menuOpen ? "open" : ""}`}>
                <Link to="/" className='link'>Home</Link>
                <Link to="/issues" className='link'> Complaints</Link>
                <Link to="/healthcare" className='link'>Hospital Info</Link>
            </div>
    </div>     
    </div>
  )
}

export default Header

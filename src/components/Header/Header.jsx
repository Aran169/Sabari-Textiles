import { NavLink } from "react-router-dom";
import React from "react";
import "./Header.css";

function Header() {
  return (
    <div className='header'>
      <div className='header-bg'>
        <a href='/'>
          <img src='logo.png' alt='Sabari textiles logo' />
          <div className='logo-text'>
            <h1>Sabari Textiles</h1>
            <span>From Loom To Living</span>
          </div>
        </a>
      </div>

      <div className='Navbar'>
        <nav>
          <ul>
            <li>
              <NavLink to='/' end>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to='/story'>Our Story</NavLink>
            </li>
            <li>
              <NavLink to='/products'>Products</NavLink>
            </li>
            <li>
              <NavLink to='/facility'>Facilities</NavLink>
            </li>
            <li>
              <NavLink to='/contact'>Contact Us</NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}

export default Header;

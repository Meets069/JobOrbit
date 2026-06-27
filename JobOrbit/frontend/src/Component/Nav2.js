import React from 'react';
import './Nav2.css';
import { NavLink } from 'react-router-dom';

function Nav2() {
  return (
    <>
      <nav className="navbar">
        <div className="logo">JobOrbit</div>
        <ul className="nav-links">
          <li>
            <NavLink exact to="/UserHome" activeClassName="active">Home</NavLink>
          </li>
          <li>
            <NavLink to="/JobListing" activeClassName="active">Job Listings</NavLink>
          </li>
          <li>
            <NavLink to="/about2" activeClassName="active">About</NavLink>
          </li>
          {/* <li>
            <NavLink to="/profile" activeClassName="active">Profile</NavLink>
          </li> */}
          <li>
            <NavLink to="/Service" activeClassName="active">Services</NavLink>
          </li>
          <li>
            <NavLink to="/Blog" activeClassName="active">Blog</NavLink>
          </li>
          
          <li>
            <NavLink to="/" activeClassName="active">Logout</NavLink>
          </li>
        </ul>
      </nav>
    </>
  );
}

export default Nav2;

import React from 'react';
import './Nav.css';

import { Link} from 'react-router-dom';


function Nav ()
{
  return (
    <>
    
        <nav className="navbar">
        <div className="logo">JobOrbit</div>
        <ul className="nav-links">
          <li><Link to="/RecruiterHome">Home</Link></li>
          <li><Link to="/About">About</Link></li>
          <li><Link to="/User">Candidates</Link></li>
          <li><Link to="/Review">Review</Link></li>
          <li><Link to="/JobApp">Job Application</Link></li>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          <li><Link to="/">Logout</Link></li>
          
        </ul>
        
      </nav>

      
   
    </>
  );
}

export default Nav;

import React from 'react';
import 'bootstrap/dist/css/bootstrap.css'; 
import Carousel from 'react-bootstrap/Carousel';
import './UserHome.css';
import Nav2 from './Nav2';
import {Link} from 'react-router-dom';

const Home2 = () => {
  return (
    <div>
      <Nav2 />
      <Link to="/profile">Profile</Link>
      <center>
        <div style={{ display: 'block', width: 1000, padding: 90 }}> 
          <Carousel> 
            <Carousel.Item interval={1500}> 
              <img 
                className="d-block w-100"
                src="jobteam.jpg"
                alt="Image One"
              /> 
              <Carousel.Caption> 
                {/* <h3>24k Talented people are getting Jobs</h3>  */}
              </Carousel.Caption> 
            </Carousel.Item> 

            <Carousel.Item interval={500}> 
              <img 
                className="d-block w-100"
                src="online.jpg"
              /> 
              <Carousel.Caption> 
                {/* <h3>Label for second slide</h3>  */}
              </Carousel.Caption> 
            </Carousel.Item> 
            <Carousel.Item interval={500}> 
              <img 
                className="d-block w-100"
                src="faster.jpg"
              /> 
              <Carousel.Caption> 
                {/* <h3>Label for second slide</h3>  */}
              </Carousel.Caption> 
            </Carousel.Item> 
          </Carousel> 
        </div> 
      </center>
    </div>
  );
};

export default Home2;
//home.js
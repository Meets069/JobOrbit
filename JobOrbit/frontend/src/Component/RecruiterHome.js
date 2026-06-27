import React from 'react'; 
import 'bootstrap/dist/css/bootstrap.css'; 
import Carousel from 'react-bootstrap/Carousel';
import Nav from './Nav';

export default function App() { 
return ( 
	<>
	<div>
		
	<Nav></Nav>
	</div>
	 <center>
	<div style={{ display: 'block', width: 1000, padding: 90 }}> 
	
	
		<Carousel> 
			
		<Carousel.Item interval={1500}> 
		<img 
			className="d-block w-100"
            src="https://mactay.com/stats/2023/03/employee-background-screening-in-Nigeria.jpg"
			alt="Image One"
		/> 
		<Carousel.Caption> 
			<h3>24k Talented people are getting Jobs</h3> 
			
		</Carousel.Caption> 
		</Carousel.Item> 
		<Carousel.Item interval={500}> 
		<img 
			className="d-block w-100"
			src="https://png.pngtree.com/thumb_back/fw800/background/20220617/pngtree-professional-employee-working-with-confidence-at-company-office-computer-workstation-photo-image_47151014.jpg"
			alt="Image Two"
		/> 
		<Carousel.Caption> 
			<h3>Label for second slide</h3> 
			 
		</Carousel.Caption> 
		</Carousel.Item> 
		
	</Carousel> 
	

	</div> 
	</center>
	</>
); 
}

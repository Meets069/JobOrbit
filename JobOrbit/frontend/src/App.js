import './App.css';
import About from './Component/About';
import About2 from './Component/About2';
import Contact from './Component/Contact';
import Review from './Component/Review';
import {BrowserRouter,Route, Routes} from 'react-router-dom';
import Login from './Component/Login';
import Register from './Component/Register';
import Welcome from './Component/Welcome'; 
import Profile from './Component/profile';  
import JobListing from './Component/JobsListing';
import Blog from './Component/Blog';
import Service from './Component/Service';
import RecruiterHome from './Component/RecruiterHome';
import UserHome from "./Component/UserHome";
import User from './Component/User';
import ForgotPassword from './Component/ForgotPassword';
import ResetPassword from './Component/ResetPassword'; 
import JobApplication from './Component/JobApplication';

function App() {
  return (
    <>
     <div className="App"> 
      
        
      
     
          <BrowserRouter>
          <Routes>
            
            <Route path="/" element={<Welcome/>} />
            <Route path="/RecruiterHome" element={<RecruiterHome/>} />
            <Route path="/UserHome" element={<UserHome/>} />
            <Route path="/About" element={<About/>} />
            <Route path="/About2" element={<About2/>} />
            <Route path="/Contact" element={<Contact/>} /> 
            <Route path="/Review" element={<Review/>} /> 
            <Route path="/Login" element={<Login/>} /> 
            <Route path="/Register" element={<Register/>} /> 
            <Route path="/profile" element={<Profile/>} />
            <Route path="/User" element={<User/>} />  
            <Route path="/JobListing" element={<JobListing/>} /> 
            <Route path="/JobApp" element={<JobApplication/>} /> 
            <Route path="/Blog" element={<Blog/>} />
            <Route path="/Service" element={<Service/>} />   
            <Route path="/forgot-password" element={<ForgotPassword/>} />   
            <Route path="/reset-password" element={<ResetPassword/>} />   

            
           
          </Routes>
      </BrowserRouter>
    

     </div> 
    </>
  );
}

export default App;

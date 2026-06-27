import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailErr, setEmailErr] = useState(false);
  const [passErr, setPassErr] = useState(false);

  function emailHandle(e) {
    let item = e.target.value;
    setEmail(item);

    const atPosition = item.indexOf("@");
    const dotPosition = item.lastIndexOf(".");
    const domainEnd = item.slice(dotPosition);

    if (
        atPosition < 2 || // There must be at least 2 characters before "@"
        dotPosition <= atPosition + 1 || // There must be at least 1 character between "@" and "."
        domainEnd !== ".com" || // Email must end with ".com"
        !item.includes("@") // Must contain "@" symbol
    ) {
        setEmailErr(true);
    } else {
        setEmailErr(false);
    }
}
  function passHandle(e) {
    let item = e.target.value;
    setPassword(item);
    setPassErr(item.length < 3);
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (email === "" || password === "") {
      alert("Fields must not be empty");
      return;
    }

    const response = await fetch('http://localhost:5000/Login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();
    
    if (response.ok && data.token) 
      {

      alert('Login successful');
      localStorage.setItem('token', data.token);
      // Check usertype and navigate accordingly
      if (data.usertype === 'User') {
        navigate('/UserHome');   //Recruiter Login
      } 
      else {
        navigate('/RecruiterHome');
      }
    } else {
      alert(data.message || 'Login failed');
    }
  };

  const pageStyle = {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundImage: "url('/login.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
  };

  const formStyle = {
    background: "rgba(255, 255, 255, 0.9)",
    padding: "40px",
    borderRadius: "15px",
    boxShadow: "0 0 20px rgba(0, 0, 0, 0.5)",
    textAlign: "center",
    width: "300px",
  };

  const headerStyle = {
    fontSize: "2.5rem",
    color: "#8BC34A", // Light green for the header
    marginBottom: "20px",
  };

  const inputStyle = {
    width: "100%",
    padding: "12px",
    margin: "10px 0",
    borderRadius: "5px",
    border: "1px solid #ccc",
    fontSize: "1rem",
  };

  const buttonStyle = {
    width: "100%",
    padding: "12px",
    background: "#8BC34A", // Light green background
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "1rem",
    marginTop: "10px",
  };

  const errorMessageStyle = {
    color: "red",
    fontSize: "0.9rem",
    margin: "10px 0",
  };

  return (
    <div style={pageStyle}>
      <form onSubmit={handleSubmit} style={formStyle}>
        <h1 style={headerStyle}>JobOrbit</h1>
        <h2 style={{ margin: "10px 0", fontSize: "1.5rem", color: "#555" }}>Login</h2>
        <input
          type="text"
          placeholder="Email"
          onChange={emailHandle}
          style={inputStyle}
        />
        {emailErr ? <span style={errorMessageStyle}>Please enter a valid email address</span> : ""}
        <input
          type="password"
          placeholder="Password"
          onChange={passHandle}
          style={inputStyle}
        />
        {passErr ? <span style={errorMessageStyle}>Password must be at least 3 characters long</span> : ""}
        <button type="submit" style={buttonStyle}>Login</button>
        <p>
          <Link to="/Register" style={{ color: "#8BC34A", textDecoration: "none", fontSize: "0.9rem" }}>Don't have an account?</Link>
        </p>

        <p>
          <Link to="/forgot-password" style={{ color: "#8BC34A", textDecoration: "none", fontSize: "0.9rem" }}>Forgot Password?</Link>
        </p>

      </form>
    </div>
  );
}
export default Login;

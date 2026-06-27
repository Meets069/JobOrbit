// src/ForgotPassword.js
import React, { useState } from 'react';
import axios from 'axios';
import { Navigate } from 'react-router-dom';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [redirect, setRedirect] = useState(false); // State to handle redirection

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/forgot-password',{ email });
      setMessage(response.data.message);

      // Set redirect to true after successful OTP request
      setRedirect(true);
    } catch (error) {
      setMessage(error.response.data.message);
    }
  };

  // Redirect to reset password page
  if (redirect) {
    return <Navigate to="/reset-password" />;
  }

  return (
    <div>
      <h2>Forgot Password</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
        />
        <button type="submit">Send OTP</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default ForgotPassword;

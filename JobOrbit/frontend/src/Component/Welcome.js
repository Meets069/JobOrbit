import React from 'react';
import { useNavigate } from 'react-router-dom';

function Welcome() {
  const navigate = useNavigate();

  const gotToNewPage = () => {
    navigate("/login");
  };

  return (
    <div style={styles.pageStyle}>
      <div style={styles.container}>
        <h1 style={styles.heading}>Welcome Page</h1>
        <button style={{ ...styles.button, ...styles.customButton }} onClick={gotToNewPage}>Login</button>
      </div>
    </div>
  );
}

const styles = {
  pageStyle: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundImage: "url('/welcome.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
  },
  container: {
    maxWidth: '600px',
    padding: '20px',
    border: '1px solid #ccc',
    borderRadius: '5px',
    textAlign: 'center',
    backgroundColor: 'rgba(255, 192, 203, 0.8)', // semi-transparent pink background
  },
  heading: {
    fontSize: '2.5rem',
    color: '#333',
  },
  button: {
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    fontSize: '1rem',
    cursor: 'pointer',
    borderRadius: '3px',
    transition: 'background-color 0.3s ease',
    marginTop: '20px',
  },
  customButton: {
    fontWeight: 'bold',
    boxShadow: '0 0 5px rgba(0, 0, 0, 0.2)',
  },
};

export default Welcome;
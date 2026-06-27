import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function Register() {
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [phoneno, setPhoneno] = useState("");
    const [usertype, setUsertype] = useState("User");
    const [userErr, setUserErr] = useState(false);
    const [emailErr, setEmailErr] = useState(false);
    const [passErr, setPassErr] = useState(false);
    const [phoneErr, setPhoneErr] = useState(false);

    function userHandle(e) {
        let item = e.target.value;
        setUsername(item);
        if (item.length < 4) {
            setUserErr(true);
        } else {
            setUserErr(false);
        }
    }

    function passHandle(e) {
        let item = e.target.value;
        setPassword(item);
        if (item.length < 6) {
            setPassErr(true);
        } else {
            setPassErr(false);
        }
    }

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

    function phoneHandle(e) {
        let item = e.target.value;
        setPhoneno(item);
        if (item.length !== 9) {
            setPhoneErr(true);
        } else {
            setPhoneErr(false);
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        const response = await fetch('http://localhost:5000/Register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, email, password, phoneno, usertype }),
        });

        const data = await response.json();
        if (response.status === 201) {
            alert('Registration successful');
            navigate('/Login');
        } else {
            alert(data.message || 'Registration failed');
        }
    };

    const pageStyle = {
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundImage: "url('/regi.jpg')",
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
        color: "#8BC34A",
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
        background: "#8BC34A",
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
                <h2 style={{ margin: "10px 0", fontSize: "1.5rem", color: "#555" }}>Register</h2>
                <input
                    type="text"
                    placeholder="Username"
                    onChange={userHandle}
                    style={inputStyle}
                />
                {userErr ? <span style={errorMessageStyle}>Username must be at least 4 characters long.</span> : ""}
                <input
                    type="text"
                    placeholder="Email"
                    onChange={emailHandle}
                    style={inputStyle}
                />
                {emailErr ? <span style={errorMessageStyle}>Please enter a valid email address.</span> : ""}
                <input
                    type="password"
                    placeholder="Password"
                    onChange={passHandle}
                    style={inputStyle}
                />
                {passErr ? <span style={errorMessageStyle}>Password must be at least 6 characters long.</span> : ""}
                <input
                    type="text"
                    placeholder="Phone Number"
                    onChange={phoneHandle}
                    style={inputStyle}
                />
                {phoneErr ? <span style={errorMessageStyle}>Phone number must be exactly 9 digits long.</span> : ""}
                <select value={usertype} onChange={(e) => setUsertype(e.target.value)} style={inputStyle}>
                    <option value="User">User</option>
                    <option value="Recruiter">Recruiter</option>
                </select>
                <button type="submit" style={buttonStyle}>Register</button>
                <p>
                    <Link to="/Login" style={{ color: "#8BC34A", textDecoration: "none", fontSize: "0.9rem" }}>Already have an account?</Link>
                </p>
            </form>
        </div>
    );
}

export default Register;

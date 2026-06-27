import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import './profile.css'; // Import the updated CSS file

const Profile = () => {
    const [userData, setUserData] = useState({
        username: '',
        email: '',
        phoneno: '',
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const token = localStorage.getItem('token');
    const navigate = useNavigate(); // Initialize the useNavigate hook

    useEffect(() => {
        const fetchUserProfile = async () => {
            try {
                const response = await axios.get('http://localhost:5000/profile', {
                    headers: { Authorization: token },
                });
                setUserData(response.data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching user profile:', error);
                setError('Could not fetch profile. Please try again later.');
            }
        };

        fetchUserProfile();
    }, [token]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setUserData({ ...userData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.put('http://localhost:5000/profile', userData, {
                headers: { Authorization: token },
            });
            setSuccessMessage('Profile updated successfully!');
            setError('');

            // Navigate to userHome after successful update
            setTimeout(() => {
                navigate('/userhome');
            }, 2); // Adding a 2-second delay for the success message

        } catch (error) {
            console.error('Error updating profile:', error);
            setError('Failed to update profile. Please try again.');
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div className="form-container">
            <h2>Update Profile</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Username:</label>
                    <input
                        type="text"
                        name="username"
                        value={userData.username}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Email:</label>
                    <input
                        type="email"
                        name="email"
                        value={userData.email}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Phone Number:</label>
                    <input
                        type="text"
                        name="phoneno"
                        value={userData.phoneno}
                        onChange={handleChange}
                        required
                    />
                </div>
                <button type="submit">Update Profile</button>
                {error && <p>{error}</p>}
                {successMessage && <p className="success-message">{successMessage}</p>}
            </form>
        </div>
    );
};

export default Profile;

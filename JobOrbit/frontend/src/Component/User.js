import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './User.css'; // Import the CSS file
import Nav from './Nav';

function User() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const result = await axios.get('http://localhost:5000/users');
      setUsers(result.data);  // Set the state with users data
    } catch (error) {
      console.error('Error fetching users:', error);  // Log any errors
    }
  };

  return (
    <>
      <Nav />
      <div className="app-container">
        <h1>User Manager</h1>

        {/* User list */}
        <ul className="task-list">
          {users.map(user => (
            <li key={user._id} className="task-item">
              <span>{user.username} - {user.email} - {user.phoneno}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default User;

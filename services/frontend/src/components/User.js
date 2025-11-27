import React, { useState } from 'react';
import axios from 'axios';

const User = ({ token, setMessage }) => {
  const [currentUser, setCurrentUser] = useState(null);

  const handleFetchUser = async () => {
    try {
      const response = await axios.get('/users/me', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCurrentUser(response.data);
    } catch (error) {
      setMessage(`Error fetching user: ${error.response.data.detail}`);
    }
  };

  const handleFetchAdmin = async () => {
    try {
      const response = await axios.get('/admin/', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage(response.data.message);
    } catch (error) => {
      setMessage(`Error fetching admin data: ${error.response.data.detail}`);
    }
  };

  return (
    <div>
      <h1>Get User</h1>
      <button onClick={handleFetchUser}>Get Current User</button>
      <button onClick={handleFetchAdmin}>Test GM Endpoint</button>
      {currentUser && (
        <div>
          <p>Username: {currentUser.username}</p>
          <p>Email: {currentUser.email}</p>
          <p>Role: {currentUser.role}</p>
        </div>
      )}
    </div>
  );
};

export default User;

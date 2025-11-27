import React, { useState } from 'react';
import './App.css';
import Register from './components/Register';
import Login from './components/Login';
import User from './components/User';

function App() {
  const [message, setMessage] = useState('');
  const [token, setToken] = useState('');

  return (
    <div className="App">
      <header className="App-header">
        <Register setMessage={setMessage} />
        <Login setToken={setToken} setMessage={setMessage} />
        <User token={token} setMessage={setMessage} />
        {message && <p>{message}</p>}
      </header>
    </div>
  );
}

export default App;

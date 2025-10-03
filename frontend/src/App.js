import React, { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("/api/users")
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.error("API error:", err));
  }, []);

  return (
    <div className="App">
      <h1>Welcome to Testing Portal</h1>
      <p>This React frontend is served by Apache and connected to Express API.</p>

      <h2>Users from backend:</h2>
      <ul>
        {users.map(u => (
          <li key={u.id}>{u.name} ({u.email})</li>
        ))}
      </ul>
    </div>
  );
}

export default App;

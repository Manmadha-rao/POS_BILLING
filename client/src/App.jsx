import React, { useState } from 'react';
import Login from './pages/Login';
import POSHome from './pages/POSHome';

export default function App() {
  const token = localStorage.getItem('pos_token');
  const [authed, setAuthed] = useState(!!token);

  function handleLogin(token, name) {
    localStorage.setItem('pos_token', token);
    localStorage.setItem('pos_name', name);
    setAuthed(true);
  }

  function handleLogout() {
    localStorage.removeItem('pos_token');
    localStorage.removeItem('pos_name');
    setAuthed(false);
  }

  return authed ? <POSHome onLogout={handleLogout} /> : <Login onLogin={handleLogin} />;
}

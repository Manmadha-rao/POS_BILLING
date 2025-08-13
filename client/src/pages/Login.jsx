/**import React, { useState } from 'react';
import { login } from '../api';

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  async function submit(e) {
    e.preventDefault();
    try {
      const res = await login(username, password);
      onLogin(res.token, res.name);
    } catch (e) {
      setErr(e.message || 'Login failed');
    }
  }

  return (
    <div style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center'}}>
      <form onSubmit={submit} style={{width:320,background:'#fff',padding:20,borderRadius:8,boxShadow:'0 2px 6px rgba(0,0,0,0.1)'}}>
        <h2 style={{margin:0,marginBottom:12}}>4AM Biryani — Cashier Login</h2>
        {err && <div style={{color:'red',marginBottom:8}}>{err}</div>}
        <input value={username} onChange={e=>setUsername(e.target.value)} placeholder="Username" style={{width:'100%',padding:8,marginBottom:8}} />
        <input value={password} onChange={e=>setPassword(e.target.value)} type="password" placeholder="Password" style={{width:'100%',padding:8,marginBottom:12}} />
        <button style={{width:'100%',padding:10,background:'#0ea5a4',color:'#fff',border:0,borderRadius:4}}>Login</button>
      </form>
    </div>
  );
}

***/

import React, { useState } from 'react';
import { login } from '../api';
import './Login.css';

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  async function submit(e) {
    e.preventDefault();
    try {
      const res = await login(username, password);
      onLogin(res.token, res.name);
    } catch (e) {
      setErr(e.message || 'Login failed');
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>4AM Biryani — Cashier Login</h2>
        {err && <div style={{ color: 'red', marginBottom: '8px' }}>{err}</div>}
        <form onSubmit={submit}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={e => setUsername(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [form, setForm] = useState({ email:'', password:'' });
  const nav = useNavigate();
  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async e => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login', form);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      nav('/');
    } catch (err) {
      alert(err.response?.data?.msg || 'Error');
    }
  };
  return (
    <div className="container">
      <div className="card">
        <h2>Login</h2>
        <form onSubmit={submit}>
          <input name="email" placeholder="Email" value={form.email} onChange={onChange} required />
          <br /><br />
          <input name="password" type="password" placeholder="Password" value={form.password} onChange={onChange} required />
          <br /><br />
          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}

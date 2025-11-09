import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar({ user }) {
  const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };
  return (
    <nav className="navbar">
      <div>
        <Link to="/" style={{ color: 'white', fontWeight:'bold', fontSize:18 }}>LinkedIn Clone</Link>
      </div>
      <div>
        {user ? (
          <>
            <span style={{ marginRight: 12 }}>{user.name}</span>
            <Link to="/profile">Profile</Link>
            <button onClick={logout} style={{ marginLeft: 8 }}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
}

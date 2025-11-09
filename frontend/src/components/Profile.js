import React from 'react';

export default function Profile() {
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  if (!user) return <div>Please login</div>;
  return (
    <div className="container">
      <div className="card">
        <h2>{user.name}</h2>
        <p>{user.email}</p>
      </div>
    </div>
  );
}

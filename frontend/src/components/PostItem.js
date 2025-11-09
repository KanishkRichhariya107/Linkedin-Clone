import React from 'react';
import api from '../api';

export default function PostItem({ post, onDeleted, onUpdated }) {
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const isOwner = user && user.id === post.user;
  const toggleLike = async () => {
    try {
      await api.post(`/posts/${post._id}/toggle-like`);
      onUpdated && onUpdated();
    } catch (err) { console.error(err); }
  };

  const remove = async () => {
    if (!window.confirm('Delete post?')) return;
    try {
      await api.delete(`/posts/${post._id}`);
      onDeleted && onDeleted(post._id);
    } catch (err) { alert('Error deleting'); }
  };

  return (
    <div className="card">
      <div className="post-meta">
        <strong>{post.userName}</strong> • {new Date(post.createdAt).toLocaleString()}
      </div>
      <div>{post.text}</div>
      {post.image && <div style={{ marginTop:8 }}><img src={post.image} style={{ maxWidth:'100%' }} alt="post" /></div>}
      <div className="post-actions">
        <button onClick={toggleLike}>Like ({post.likes?.length || 0})</button>
        {isOwner && <button onClick={remove}>Delete</button>}
      </div>
    </div>
  );
}

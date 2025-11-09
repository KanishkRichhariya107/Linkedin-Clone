import React, { useState } from 'react';
import api from '../api';

export default function CreatePost({ onPosted }) {
  const [text, setText] = useState('');
  const [imageB64, setImageB64] = useState('');

  const onFile = e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setImageB64(reader.result);
    reader.readAsDataURL(file);
  };

  const submit = async e => {
    e.preventDefault();
    if (!text.trim()) return alert('Write something!');
    try {
      const res = await api.post('/posts', { text, image: imageB64 || undefined });
      setText(''); setImageB64('');
      onPosted && onPosted(res.data);
    } catch (err) {
      alert(err.response?.data?.msg || 'Error posting');
    }
  };

  return (
    <div className="card">
      <h3>Create a post</h3>
      <form onSubmit={submit}>
        <textarea value={text} onChange={e => setText(e.target.value)} placeholder="What's on your mind?" />
        <div style={{ marginTop:8 }}>
          <input type="file" onChange={onFile} accept="image/*" />
        </div>
        <div style={{ marginTop:8 }}>
          <button type="submit">Post</button>
        </div>
      </form>
    </div>
  );
}

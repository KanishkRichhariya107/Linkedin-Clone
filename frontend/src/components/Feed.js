import React, { useEffect, useState } from 'react';
import api from '../api';
import CreatePost from './CreatePost';
import PostItem from './PostItem';

export default function Feed() {
  const [posts, setPosts] = useState([]);

  const load = async () => {
    try {
      const res = await api.get('/posts');
      setPosts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { load(); }, []);

  return (
    <div className="container">
      <CreatePost onPosted={p => setPosts(prev => [p, ...prev])} />
      <div style={{ marginTop: 12 }}>
        {posts.map(p => (
          <PostItem key={p._id} post={p} onDeleted={id => setPosts(prev => prev.filter(x => x._id !== id))} onUpdated={load} />
        ))}
      </div>
    </div>
  );
}

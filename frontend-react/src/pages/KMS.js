import React, { useEffect, useState } from 'react';
import API from '../services/api';
import KMSCard from '../components/KMSCard';

export default function KMS() {
  const [items, setItems] = useState([]);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  // Load all KMS articles
  const load = async () => {
    try {
      const res = await API.get('/kms');
      setItems(res.data);
    } catch (err) {
      console.error('Error loading KMS data:', err);
    }
  };

  useEffect(() => {
    load();
  }, []);

  // Create new article
  const create = async () => {
    if (!title.trim() || !body.trim()) return alert('Fill in both fields');
    try {
      await API.post('/kms', { title, body });
      setTitle('');
      setBody('');
      load();
    } catch (err) {
      console.error('Error creating KMS entry:', err);
    }
  };

  // Delete article
  const remove = async (id) => {
    if (!window.confirm('Delete this entry?')) return;
    try {
      await API.delete(`/kms/${id}`);
      load();
    } catch (err) {
      console.error('Error deleting:', err);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: 700, margin: '0 auto' }}>
      <h2>Knowledge Management System (KMS)</h2>

      <div style={{ marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ width: '100%', padding: 8, marginBottom: 10 }}
        />
        <textarea
          placeholder="Body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          style={{ width: '100%', padding: 8, height: 100 }}
        />
        <button onClick={create} style={{ marginTop: 10 }}>
          Add Article
        </button>
      </div>

      {items.map((item) => (
        <KMSCard key={item.id} item={item} onDelete={() => remove(item.id)} />
      ))}
    </div>
  );
}

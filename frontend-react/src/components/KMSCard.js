import React from 'react';

export default function KMSCard({ item, onDelete }) {
  return (
    <div
      style={{
        border: '1px solid #ddd',
        borderRadius: 6,
        padding: 12,
        marginBottom: 10,
      }}
    >
      <h3>{item.title}</h3>
      <p>{item.body}</p>
      <small>Created: {new Date(item.created_at).toLocaleString()}</small>
      <br />
      <button
        onClick={onDelete}
        style={{
          background: 'red',
          color: 'white',
          border: 'none',
          padding: '6px 10px',
          borderRadius: 4,
          marginTop: 8,
        }}
      >
        Delete
      </button>
    </div>
  );
}

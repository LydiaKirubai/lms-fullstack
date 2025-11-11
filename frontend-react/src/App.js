import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import KMS from './pages/KMS';
import Login from './pages/Login';

export default function App() {
  return (
    <Router>
      <nav style={{ padding: 10, background: '#f5f5f5' }}>
        <Link to="/" style={{ marginRight: 10 }}>Home</Link>
        <Link to="/kms">KMS</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/kms" element={<KMS />} />
      </Routes>
    </Router>
  );
}

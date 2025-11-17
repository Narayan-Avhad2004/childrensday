import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function SendWishPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [wish, setWish] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !wish.trim()) {
      setMessage('Please enter your name and a wish message.');
      return;
    }

    const newWish = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim() || null,
      wish: wish.trim(),
      createdAt: new Date().toISOString(),
    };

    const stored = localStorage.getItem('kidsfest_wishes');
    const arr = stored ? JSON.parse(stored) : [];
    const updated = [newWish, ...arr];
    localStorage.setItem('kidsfest_wishes', JSON.stringify(updated));

    setMessage('Your wish was sent! Thank you 😊');
    setName('');
    setEmail('');
    setWish('');

    setTimeout(() => {
      navigate('/wishes');
    }, 1100);
  }

  return (
    <div className="container" style={{ paddingTop: 36 }}>
      <h1 style={{ textAlign: 'center', fontSize: 36, color: '#4f46e5', fontWeight: 800, marginBottom: 18 }}>
        Send a Wish to the Kids
      </h1>

      <div className="form-card" style={{ maxWidth: 720 }}>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Your Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Happy Contributor"
            />
          </div>

          <div className="form-group">
            <label>Email (optional)</label>
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
            />
          </div>

          <div className="form-group">
            <label>Your Message/Wish</label>
            <textarea
              rows="5"
              value={wish}
              onChange={(e) => setWish(e.target.value)}
              placeholder="Wishing all the children a day filled with ice cream and sunshine!"
            />
          </div>

          <div style={{ textAlign: 'center', marginTop: 8 }}>
            <button className="btn" type="submit">📨 Send Wish</button>
          </div>

          {message && <div className="notice" role="status" aria-live="polite" style={{ marginTop: 12 }}>{message}</div>}
        </form>
      </div>
    </div>
  );
}

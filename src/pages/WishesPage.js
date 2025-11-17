import React, { useState, useEffect } from 'react';

export default function WishesPage(){
  const [wish, setWish] = useState('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [saved, setSaved] = useState([]);

  useEffect(() => {
    const s = localStorage.getItem('kidsfest_wishes');
    if (s) setSaved(JSON.parse(s));
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    if (!wish.trim() || !name.trim()) {
      setMessage('Please write a wish and enter your name.');
      return;
    }
    const nw = { id: Date.now(), wish: wish.trim(), name: name.trim(), createdAt: new Date().toISOString() };
    const updated = [nw, ...saved];
    setSaved(updated);
    localStorage.setItem('kidsfest_wishes', JSON.stringify(updated));
    setMessage(`Thank you, ${name}! Your wish has been saved. 🥳`);
    setWish(''); setName('');
  }

  return (
    <div className="container" style={{paddingTop:36}}>
      <h1 style={{textAlign:'center', fontSize:36, color:'#4f46e5', fontWeight:800, marginBottom:18}}>Send a Happy Wish!</h1>

      <div className="form-card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Your Message/Wish</label>
            <textarea rows="4" value={wish} onChange={e=>setWish(e.target.value)} placeholder="Wishing all the children a day filled with ice cream and sunshine!" />
          </div>

          <div className="form-group">
            <label>Your Name</label>
            <input type="text" value={name} onChange={e=>setName(e.target.value)} placeholder="e.g., Happy Contributor" />
          </div>

          <div style={{textAlign:'center', marginTop:8}}>
            <button className="btn" type="submit">📨 Send Wish!</button>
          </div>

          {message && <div className="notice" role="status" aria-live="polite">{message}</div>}
        </form>
      </div>

      {saved.length > 0 && (
        <div style={{maxWidth:760, margin:'22px auto 60px', padding:'0 18px'}}>
          <h2 style={{fontSize:22, fontWeight:800, color:'#4f46e5', marginBottom:12}}>Previous Wishes</h2>
          <div style={{display:'grid', gap:12}}>
            {saved.map(w => (
              <div key={w.id} style={{background:'#fff', padding:12, borderRadius:10, boxShadow:'0 8px 24px rgba(2,6,23,0.04)'}}>
                <div style={{fontSize:12, color:'#6b7280'}}>{new Date(w.createdAt).toLocaleString()}</div>
                <div style={{marginTop:6, color:'#111827'}}>{w.wish}</div>
                <div style={{marginTop:8, fontSize:13, color:'#4f46e5', fontWeight:700}}>— {w.name}</div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}

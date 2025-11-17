import React from 'react';

const items = [
  { id:1, emoji:'🎨', title:'Art & Craft Corner', time:'10:00 AM - 11:30 AM', desc:'Make colorful paper crowns and masks!' },
  { id:2, emoji:'📖', title:'Storytelling Time', time:'11:30 AM - 12:30 PM', desc:'Listen to magical tales of adventure and friendship.' },
  { id:3, emoji:'🗺️', title:'Treasure Hunt', time:'01:30 PM - 02:30 PM', desc:'Find hidden clues and win exciting prizes!' },
  { id:4, emoji:'🎭', title:'Puppet Show', time:'02:30 PM - 03:30 PM', desc:'An exciting show featuring silly characters.' },
];

export default function ActivitiesPage(){
  return (
    <div className="container activities" style={{paddingTop:40}}>
      <h1 style={{textAlign:'center', fontSize:36, fontWeight:800, color:'#d63384', marginBottom:22}}>Fun-Filled Activities Schedule</h1>
      <div style={{display:'grid', gap:14}}>
        {items.map(it => (
          <div key={it.id} className="activity-item">
            <div className="activity-emoji">{it.emoji}</div>
            <div>
              <div className="activity-title">{it.title}</div>
              <div style={{color:'#d63384', fontWeight:700, marginBottom:8}}>{it.time}</div>
              <div style={{color:'#374151'}}>{it.desc}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{textAlign:'center', marginTop:24, color:'#d63384', fontWeight:700}}>See you there for an amazing day!</div>
    </div>
  );
}

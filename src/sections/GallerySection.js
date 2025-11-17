import React from 'react';

const items = [
  { id:1, img:'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format', title:'Joyful Moments', color:'#fee2e2' },
  { id:2, img:'https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?q=80&w=800&auto=format', title:'Sharing Treats', color:'#ecfdf5' },
  { id:3, img:'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=800&auto=format', title:'Photo Booth Fun', color:'#f3e8ff' },
  { id:4, img:'https://images.unsplash.com/photo-1508921912186-1d1a45ebb3c1?q=80&w=800&auto=format', title:'Bright Stars', color:'#fff7ed' },
];

export default function GallerySection(){
  return (
    <div className="gallery-grid">
      {items.map(it => (
        <div key={it.id} className="card" style={{background:it.color}}>
          <div className="avatar">
            <img src={it.img} alt={it.title} />
          </div>
          <h3>{it.title}</h3>
          <p>See the smiles!</p>
        </div>
      ))}
    </div>
  );
}

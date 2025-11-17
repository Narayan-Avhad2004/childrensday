import React from 'react';

export default function HeroSection(){
  return (
    <section className="hero">
      <div className="inner">
        <h1>Happy Children's Day!</h1>
        <p>A day full of fun, laughter, and endless possibilities.</p>
        <div className="icons" aria-hidden>
          <div className="icon-bubble">💗</div>
          <div className="icon-bubble">⭐</div>
          <div className="icon-bubble">😊</div>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import HeroSection from '../sections/HeroSection';
import GallerySection from '../sections/GallerySection';

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <section className="section container">
        <h2 className="section-title">Our Favorite Memories</h2>
        <GallerySection />
      </section>
      <div className="footer-note">🎉 Celebrating the future, today! 🎉</div>
    </div>
  );
}

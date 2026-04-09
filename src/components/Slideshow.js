// ============================================================
// components/Slideshow.js - Promotional Image Slideshow
// ============================================================

import React, { useState, useEffect, useCallback } from 'react';
import './Slideshow.css';

// Promotional slide data
const SLIDES = [
  {
    id: 1,
    image: 'https://static.vecteezy.com/system/resources/thumbnails/070/020/347/small/electronic-devices-arrangement-on-wooden-surface-technology-and-modern-lifestyle-free-photo.jpg',
    title: 'Electronics Picks',
    subtitle: 'Smart upgrades for work, play, and everyday use',
    accent: '#FF6B35',
  },
  {
    id: 2,
    image: 'https://img.freepik.com/free-photo/top-view-accessoires-travel-with-women-clothing-concept-white-mobilephone-watch-bag-hat-map-camera-necklace-trousers-sunglasses-white-wood-table_1921-106.jpg',
    title: 'Accessories Update',
    subtitle: 'Refined everyday essentials with a premium finish',
    accent: '#FFD166',
  },
  {
    id: 3,
    image: 'https://cdn.runrepeat.com/storage/gallery/buying_guide_primary/2012/best-wide-toebox-walking-shoes-24310588-main.jpg',
    title: 'Footwear Comfort',
    subtitle: 'Built for daily movement and long-lasting wear',
    accent: '#06d6a0',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1523755231516-e43fd2e8dca5?w=1200&h=400&fit=crop',
    title: 'Home Essentials',
    subtitle: 'Practical pieces that make your space work better',
    accent: '#8B5CF6',
  },
];

const Slideshow = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Go to next slide
  const nextSlide = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    setTimeout(() => setIsTransitioning(false), 500);
  }, [isTransitioning]);

  // Go to previous slide
  const prevSlide = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
    setTimeout(() => setIsTransitioning(false), 500);
  }, [isTransitioning]);

  // Go to specific slide
  const goToSlide = (index) => {
    if (isTransitioning || index === currentSlide) return;
    setIsTransitioning(true);
    setCurrentSlide(index);
    setTimeout(() => setIsTransitioning(false), 500);
  };

  // Auto-play: change slides every 3 seconds
  useEffect(() => {
    const interval = setInterval(nextSlide, 3000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <div className="slideshow">
      {/* Slides Container */}
      <div className="slideshow-track" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
        {SLIDES.map((slide) => (
          <div key={slide.id} className="slide">
            <img src={slide.image} alt={slide.title} className="slide-image" />
            <div className="slide-overlay"></div>
            <div className="slide-content">
              <span className="slide-badge" style={{ background: slide.accent }}>
                Limited Time
              </span>
              <h2 className="slide-title">{slide.title}</h2>
              <p className="slide-subtitle">{slide.subtitle}</p>
              <button className="slide-btn" style={{ background: slide.accent }}>
                Shop Now
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button className="slideshow-arrow slideshow-arrow-left" onClick={prevSlide} aria-label="Previous slide">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6"></polyline>
        </svg>
      </button>
      <button className="slideshow-arrow slideshow-arrow-right" onClick={nextSlide} aria-label="Next slide">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6"></polyline>
        </svg>
      </button>

      {/* Indicator Dots */}
      <div className="slideshow-dots">
        {SLIDES.map((_, index) => (
          <button
            key={index}
            className={`slideshow-dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Slideshow;

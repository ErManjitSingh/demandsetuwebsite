import React, { useState, useRef, useEffect } from 'react';

const productCarouselImages = [
  'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?&auto=format&fit=crop&w=1920&q=80',
  'https://images.unsplash.com/photo-1707344088547-3cf7cea5ca49?&auto=format&fit=crop&w=1920&q=80',
  'https://images.unsplash.com/photo-1501785888041-af3ef285b470?&auto=format&fit=crop&w=1920&q=80',
  'https://images.unsplash.com/photo-1488085061387-422e29b40080?&auto=format&fit=crop&w=1920&q=80',
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?&auto=format&fit=crop&w=1920&q=80',
];

const ProductCarousel = ({ containerClassName = '' }) => {
  const [current, setCurrent] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const timeoutRef = useRef(null);
  const length = productCarouselImages.length;

  // Auto-slide every 5 seconds
  useEffect(() => {
    timeoutRef.current = setTimeout(() => {
      setCurrent(prev => (prev + 1) % length);
    }, 5000);
    return () => clearTimeout(timeoutRef.current);
  }, [current, length]);

  // Navigation handlers
  const nextSlide = () => setCurrent(prev => (prev + 1) % length);
  const prevSlide = () => setCurrent(prev => (prev - 1 + length) % length);

  // Touch/drag handlers
  const handleTouchStart = e => setTouchStart(e.touches[0].clientX);
  const handleTouchMove = e => setTouchEnd(e.touches[0].clientX);
  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    if (distance > 50) nextSlide();
    if (distance < -50) prevSlide();
    setTouchStart(null);
    setTouchEnd(null);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = e => {
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'ArrowRight') nextSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  return (
    <div className={`relative mx-auto w-full select-none ${containerClassName}`}>
      {/* Images */}
      <div
        className="overflow-hidden rounded-xl"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {productCarouselImages.map((src, idx) => (
            <img
              key={idx}
              src={src}
              alt={`Product ${idx + 1}`}
              className="h-64 w-full flex-shrink-0 object-cover sm:h-80 md:h-[28rem]"
              draggable="false"
            />
          ))}
        </div>
      </div>
      {/* Left Arrow */}
      <button
        className="absolute left-2 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-white/80 p-2 text-gray-800 shadow-md transition-all duration-200 hover:bg-white sm:block"
        onClick={prevSlide}
        aria-label="Previous image"
      >
        <svg
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      {/* Right Arrow */}
      <button
        className="absolute right-2 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-white/80 p-2 text-gray-800 shadow-md transition-all duration-200 hover:bg-white sm:block"
        onClick={nextSlide}
        aria-label="Next image"
      >
        <svg
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>
      {/* Dots for navigation */}
      <div className="mt-4 flex justify-center gap-2">
        {productCarouselImages.map((_, idx) => (
          <button
            key={idx}
            className={`h-2.5 w-2.5 rounded-full transition-all duration-200 ${
              current === idx ? 'scale-125 bg-orange-500' : 'bg-gray-300'
            }`}
            onClick={() => setCurrent(idx)}
            aria-label={`Go to image ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductCarousel;

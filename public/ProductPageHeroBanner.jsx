import React, { useState, useEffect } from 'react';

const dubaiImages = [
  '/img1-church.jpg',  // This should work
  '/img1-church.jpg',  // Repeat for testing
  '/img1-church.jpg',
  '/img1-church.jpg',
  '/img1-church.jpg',
];

const ProductPageHeroBanner = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Preload all images
  useEffect(() => {
    dubaiImages.forEach(src => {
      const img = new window.Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex(prevIndex => (prevIndex + 1) % dubaiImages.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-[45rem]">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000 ease-in-out"
        style={{
          backgroundImage: `url('${dubaiImages[currentImageIndex]}')`,
        }}
      />
      <div className="absolute inset-0 bg-black/30" />
    </section>
  );
};

export default ProductPageHeroBanner;

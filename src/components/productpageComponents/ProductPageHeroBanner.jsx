import React, { useState, useEffect } from 'react';

const dubaiImages = [
  'https://images.unsplash.com/photo-1740295522395-20f5bf45b67d?&auto=format&fit=crop&w=1920&q=80', // Desert with vehicles
  'https://images.unsplash.com/photo-1590687792889-b197ec8d71d5?&auto=format&fit=crop&w=1920&q=80', // City skyline sunset
  'https://images.unsplash.com/photo-1688671525781-d9447cf1abd2?&auto=format&fit=crop&w=1920&q=80', // Burj Khalifa skyline
  'https://images.unsplash.com/photo-1700022319208-eefb7b8afaac?&auto=format&fit=crop&w=1920&q=80', // Dubai Marina at night
  'https://images.unsplash.com/photo-1462007895615-c8c073bebcd8?&auto=format&fit=crop&w=1920&q=80', // Downtown Dubai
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

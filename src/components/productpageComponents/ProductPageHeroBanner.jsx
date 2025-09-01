import React, { useState, useEffect, useRef } from "react";

const dubaiImages = [
  "/img12sea.webp",
  "/img9sunrise.webp",
  "/img11snow.webp",
  "/img8fuji.webp",
  "/img7japan.webp",
  "/img8thailand.webp",
];

const ROTATION_INTERVAL = 3000; // 3 seconds

const ProductPageHeroBanner = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const intervalRef = useRef(null);

  // Preload images
  useEffect(() => {
    dubaiImages.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % dubaiImages.length);
  };

  const startRotation = () => {
    stopRotation();
    intervalRef.current = setInterval(nextImage, ROTATION_INTERVAL);
  };

  const stopRotation = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  useEffect(() => {
    startRotation();
    return stopRotation;
  }, []);

  return (
    <section className="relative h-[45rem] overflow-hidden z-0">
  {/* Images Stack */}
  {dubaiImages.map((src, index) => (
    <img
      key={index}
      src={src}
      alt={`Slide ${index + 1}`}
      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
        index === currentIndex ? "opacity-100 z-0" : "opacity-0 z-0"
      }`}
    />
  ))}

  {/* Overlay */}
  <div className="absolute inset-0 bg-black/30 z-10" />

  {/* Counter */}
  <div className="absolute bottom-4 right-4 bg-black/60 text-white px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm z-20">
    {currentIndex + 1} / {dubaiImages.length}
  </div>

  {/* Dots */}
  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-20">
    {dubaiImages.map((_, idx) => (
      <button
        key={idx}
        onClick={() => {
          setCurrentIndex(idx);
          startRotation();
        }}
        className={`w-3 h-3 rounded-full transition-all duration-300 ${
          idx === currentIndex
            ? "bg-white scale-125"
            : "bg-white/50 hover:bg-white/75"
        }`}
      />
    ))}
  </div>
</section>

  );
};

export default ProductPageHeroBanner;

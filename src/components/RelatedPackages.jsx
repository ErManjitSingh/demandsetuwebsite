import React, { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const useDragScroll = () => {
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const containerRef = useRef(null);

  const handleMouseDown = e => {
    e.preventDefault();
    setIsDragging(true);
    setStartX(e.pageX - containerRef.current.offsetLeft);
    setScrollLeft(containerRef.current.scrollLeft);
    containerRef.current.classList.add('select-none');
  };

  const handleMouseMove = e => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - containerRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    containerRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    containerRef.current?.classList.remove('select-none');
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
    containerRef.current?.classList.remove('select-none');
  };

  const scrollCards = direction => {
    if (containerRef.current) {
      const scrollAmount = direction === 'left' ? -420 : 420;
      containerRef.current.scrollBy({
        left: scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return {
    containerRef,
    handleMouseDown,
    handleMouseMove,
    handleMouseUp,
    handleMouseLeave,
    scrollCards,
  };
};

const relatedPackages = [
  {
    id: 1,
    image: 'https://images.pexels.com/photos/3467921/pexels-photo-3467921.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Himalayan Adventure',
    duration: '7 Days',
    subtitle: 'Explore the majestic Himalayas with guided treks and local experiences.',
  },
  {
    id: 2,
    image: 'https://images.pexels.com/photos/2174656/pexels-photo-2174656.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Beachside Bliss',
    duration: '5 Days',
    subtitle: 'Relax on pristine beaches and enjoy water sports in Goa.',
  },
  {
    id: 3,
    image: 'https://images.pexels.com/photos/2314983/pexels-photo-2314983.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Cultural Rajasthan',
    duration: '6 Days',
    subtitle: 'Experience the vibrant culture and palaces of Rajasthan.',
  },
  {
    id: 4,
    image: 'https://images.pexels.com/photos/32547450/pexels-photo-32547450/free-photo-of-intricate-stone-pillars-of-ancient-temple-architecture.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Temple Trails',
    duration: '4 Days',
    subtitle: 'Visit ancient temples and spiritual sites across South India.',
  },
  {
    id: 5,
    image: 'https://images.pexels.com/photos/5458388/pexels-photo-5458388.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Wildlife Safari',
    duration: '3 Days',
    subtitle: 'Experience the thrill of wildlife safaris in national parks.',
  },
];

const RelatedPackages = () => {
  const scroll = useDragScroll();

  return (
    <div className="relative max-w-[90rem] mx-auto px-6 py-12">
      <h2 className="text-4xl font-bold text-orange-500 mb-8">
        Related Packages
      </h2>

      {/* Scroll Buttons */}
      <button
        onClick={() => scroll.scrollCards('left')}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-4 hover:scale-110 transition"
      >
        <ChevronLeft className="w-8 h-8 text-gray-800" />
      </button>
      <button
        onClick={() => scroll.scrollCards('right')}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-4 hover:scale-110 transition"
      >
        <ChevronRight className="w-8 h-8 text-gray-800" />
      </button>

      {/* Cards */}
      <div
        ref={scroll.containerRef}
        onMouseDown={scroll.handleMouseDown}
        onMouseMove={scroll.handleMouseMove}
        onMouseUp={scroll.handleMouseUp}
        onMouseLeave={scroll.handleMouseLeave}
        className="flex gap-6 overflow-x-auto scrollbar-hide cursor-grab active:cursor-grabbing px-2 pb-4"
      >
        {relatedPackages.map(pkg => (
          <div
            key={pkg.id}
            className="min-w-[340px] max-w-[360px] flex-shrink-0 bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:scale-[1.03] transition-transform duration-300"
          >
            <div
              className="h-64 bg-cover bg-center relative"
              style={{ backgroundImage: `url(${pkg.image})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
              <span className="absolute bottom-3 left-3 text-white text-sm bg-orange-500 px-4 py-1 rounded-full shadow-md">
                {pkg.duration}
              </span>
            </div>
            <div className="p-5">
              <h3 className="text-lg font-semibold text-gray-800">{pkg.title}</h3>
              <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                {pkg.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RelatedPackages;
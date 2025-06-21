import React, { useState, useRef } from 'react';
import TripSection from './TripSection';

// --- useDragScroll hook copied from ListingPage.jsx ---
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
    if (containerRef.current) {
      containerRef.current.classList.remove('select-none');
    }
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
    if (containerRef.current) {
      containerRef.current.classList.remove('select-none');
    }
  };

  const scrollCards = direction => {
    if (containerRef.current) {
      const scrollAmount = direction === 'left' ? -320 : 320;
      containerRef.current.scrollBy({
        left: scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return {
    containerRef,
    isDragging,
    handleMouseDown,
    handleMouseMove,
    handleMouseUp,
    handleMouseLeave,
    scrollCards,
  };
};
// --- end useDragScroll ---

const relatedPackages = [
  {
    id: 1,
    image:
      'https://images.pexels.com/photos/3467921/pexels-photo-3467921.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Himalayan Adventure',
    duration: '7 Days',
    subtitle: 'Explore the majestic Himalayas with guided treks and local experiences.',
  },
  {
    id: 2,
    image:
      'https://images.pexels.com/photos/2174656/pexels-photo-2174656.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Beachside Bliss',
    duration: '5 Days',
    subtitle: 'Relax on pristine beaches and enjoy water sports in Goa.',
  },
  {
    id: 3,
    image:
      'https://images.pexels.com/photos/2314983/pexels-photo-2314983.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Cultural Rajasthan',
    duration: '6 Days',
    subtitle: 'Experience the vibrant culture and palaces of Rajasthan.',
  },
  {
    id: 4,
    image:
      'https://images.pexels.com/photos/32547450/pexels-photo-32547450/free-photo-of-intricate-stone-pillars-of-ancient-temple-architecture.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Temple Trails',
    duration: '4 Days',
    subtitle: 'Visit ancient temples and spiritual sites across South India.',
  },
  {
    id: 5,
    image:
      'https://images.pexels.com/photos/5458388/pexels-photo-5458388.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Wildlife Safari',
    duration: '3 Days',
    subtitle: 'Experience the thrill of wildlife safaris in national parks.',
  },
  {
    id: 6,
    image:
      'https://images.pexels.com/photos/2005300/pexels-photo-2005300.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Backwaters of Kerala',
    duration: '5 Days',
    subtitle: 'Cruise through the serene backwaters and lush landscapes of Kerala.',
  },
  {
    id: 7,
    image:
      'https://images.pexels.com/photos/169677/pexels-photo-169677.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Desert Dunes',
    duration: '4 Days',
    subtitle: 'Camel rides and desert camping in the Thar Desert.',
  },
  {
    id: 8,
    image:
      'https://images.pexels.com/photos/417173/pexels-photo-417173.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Tea Gardens of Assam',
    duration: '6 Days',
    subtitle: 'Tour lush tea estates and enjoy local flavors in Assam.',
  },
  {
    id: 9,
    image:
      'https://images.pexels.com/photos/417142/pexels-photo-417142.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Sikkim Serenity',
    duration: '7 Days',
    subtitle: 'Discover the tranquil beauty and monasteries of Sikkim.',
  },
];

const RelatedPackages = () => {
  const scroll = useDragScroll();
  return (
    <TripSection
      title="Related Packages"
      trips={relatedPackages}
      scroll={scroll}
      cardKey="id"
      customTitleClass="text-3xl font-bold m-0 font-cursive text-left text-orange-500"
    />
  );
};

export default RelatedPackages;

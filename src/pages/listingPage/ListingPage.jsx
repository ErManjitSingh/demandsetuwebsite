'use client';

import { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { useDemand } from '../../contexts/DemandContext';
import {
  Star,
  Search,
  TelescopeIcon as Binoculars,
  Building,
  User,
  LandmarkIcon as Monument,
  Phone,
  ChevronLeft,
  ChevronRight,
  Instagram,
  Facebook,
  Twitter,
  Linkedin,
  Youtube,
} from 'lucide-react';
import ListingPageFooterBanner from '../../components/listingpageComponents/ListingPageFooterBanner';
import Article from '@/components/articles_blogs/Article';
import ListingPageHeroBanner from '@/components/listingpageComponents/ListingPageHeroBanner';
import TravelPerfection from '@/components/TravelPerfection';

// Custom hook for drag scrolling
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

const ListingPage = () => {
  const { country, slug } = useParams();
  const { demands, loading } = useDemand();
  const [currentDemand, setCurrentDemand] = useState(null);
  const [activeTab, setActiveTab] = useState('Tour');

  // Add the drag scroll hook
  const domesticScroll = useDragScroll();
  const internationalScroll = useDragScroll();
  const honeymoonScroll = useDragScroll();

  useEffect(() => {
    if (demands && demands.length > 0 && slug) {
      const demand = demands.find(d => d.slug === `${country}/${slug}`);
      setCurrentDemand(demand);
    }
  }, [demands, country, slug]);

  if (loading) {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
        }}
      >
        <div style={{ fontSize: '1.25rem' }}>Loading...</div>
      </div>
    );
  }

  // First, update the domesticTrips array to include 8 cards
  const domesticTrips = [
    {
      id: 1,
      title: 'Himachal Pradesh',
      duration: '5 Days & 4 nights',
      subtitle: 'Escape to Himachal | Inclusive Deals',
      image:
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      buttonText: 'Request Callback',
    },
    {
      id: 2,
      title: 'Kashmir',
      duration: '5 Days & 4 nights',
      subtitle: 'Escape to Kashmir| Inclusive Deals',
      image:
        'https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      buttonText: 'Request Callback',
    },
    {
      id: 3,
      title: 'Meghalaya',
      duration: '5 Days & 4 nights',
      subtitle: 'Escape to Meghalaya| Inclusive Deals',
      image:
        'https://images.unsplash.com/photo-1552978534-9d01e1f91517?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bWVnaGFsYXlhfGVufDB8fDB8fHww',
      buttonText: 'Request Callback',
    },
    {
      id: 4,
      title: 'Kerala',
      duration: '5 Days & 4 nights',
      subtitle: 'Escape to Kerala| Inclusive Deals',
      image:
        'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      buttonText: 'Request Callback',
    },
    {
      id: 5,
      title: 'Rajasthan',
      duration: '6 Days & 5 nights',
      subtitle: 'Royal Rajasthan Experience',
      image:
        'https://images.unsplash.com/photo-1599661046289-e31897846e41?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      buttonText: 'Request Callback',
    },
    {
      id: 6,
      title: 'Goa',
      duration: '4 Days & 3 nights',
      subtitle: 'Beach Paradise Package',
      image:
        'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      buttonText: 'Request Callback',
    },
    {
      id: 7,
      title: 'Sikkim',
      duration: '5 Days & 4 nights',
      subtitle: 'Himalayan Adventure',
      image:
        'https://images.unsplash.com/photo-1585409677983-0f6c41ca9c3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      buttonText: 'Request Callback',
    },
    {
      id: 8,
      title: 'Andaman',
      duration: '6 Days & 5 nights',
      subtitle: 'Island Paradise Package',
      image:
        'https://images.unsplash.com/photo-1586016413664-864c0dd76f53?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      buttonText: 'Request Callback',
    },
  ];
  const internationalTrips = [
    {
      id: 1,
      title: 'Bali',
      duration: '5 Days & 4 nights',
      subtitle: 'Escape to Bali | Flight Inclusive',
      image:
        'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      buttonText: 'Request Callback',
    },
    {
      id: 2,
      title: 'Thailand',
      duration: '5 Days & 4 nights',
      subtitle: 'Escape to Thailand | Flight Inclusive',
      image:
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      buttonText: 'Request Callback',
    },
    {
      id: 3,
      title: 'Dubai',
      duration: '5 Days & 4 nights',
      subtitle: 'Escape to Dubai | Flight Inclusive',
      image:
        'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      buttonText: 'Request Callback',
    },
    {
      id: 4,
      title: 'Europe',
      duration: '5 Days & 4 nights',
      subtitle: 'Escape to Europe | Flight Inclusive',
      image:
        'https://images.unsplash.com/photo-1471623432079-b009d30b6729?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      buttonText: 'Request Callback',
    },
    {
      id: 5,
      title: 'Singapore',
      duration: '4 Days & 3 nights',
      subtitle: 'Singapore City Experience',
      image:
        'https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      buttonText: 'Request Callback',
    },
    {
      id: 6,
      title: 'Maldives',
      duration: '5 Days & 4 nights',
      subtitle: 'Maldives Beach Paradise',
      image:
        'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      buttonText: 'Request Callback',
    },
    {
      id: 7,
      title: 'Turkey',
      duration: '6 Days & 5 nights',
      subtitle: 'Historic Turkey Adventure',
      image:
        'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      buttonText: 'Request Callback',
    },
    {
      id: 8,
      title: 'Switzerland',
      duration: '6 Days & 5 nights',
      subtitle: 'Swiss Alps & Lakes',
      image:
        'https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      buttonText: 'Request Callback',
    },
  ];

  const honeymoonTrips = [
    {
      id: 1,
      title: 'Bali',
      duration: '5 Days & 4 nights',
      subtitle: 'Escape to Bali | Flight Inclusive',
      image:
        'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 2,
      title: 'Maldives',
      duration: '5 Days & 4 nights',
      subtitle: 'Escape to Maldives | Flight Inclusive',
      image:
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 3,
      title: 'Thailand',
      duration: '5 Days & 4 nights',
      subtitle: 'Escape to Thailand | Flight Inclusive',
      image:
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 4,
      title: 'Europe',
      duration: '5 Days & 4 nights',
      subtitle: 'Escape to Europe | Flight Inclusive',
      image:
        'https://images.unsplash.com/photo-1471623432079-b009d30b6729?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 5,
      title: 'Santorini',
      duration: '6 Days & 5 nights',
      subtitle: 'Romantic Santorini Escape',
      image:
        'https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 6,
      title: 'Paris',
      duration: '5 Days & 4 nights',
      subtitle: 'Paris City of Love',
      image:
        'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 7,
      title: 'Venice',
      duration: '5 Days & 4 nights',
      subtitle: 'Venetian Romance',
      image:
        'https://images.unsplash.com/photo-1464983953574-0892a716854b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 8,
      title: 'Mauritius',
      duration: '6 Days & 5 nights',
      subtitle: 'Mauritius Island Retreat',
      image:
        'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    },
  ];

  const containerStyle = {
    maxWidth: '80rem',
    margin: '0 auto',
    paddingLeft: '1rem',
    paddingRight: '1rem',
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '1.5rem',
  };

  const cardImageStyle = {
    position: 'relative',
    height: '12rem',
    borderRadius: '0.75rem 0.75rem 0 0',
    overflow: 'hidden',
  };

  const imageStyle = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  };

  const overlayStyle = {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    background: 'linear-gradient(to top, rgba(0, 0, 0, 0.7), transparent)',
    padding: '1rem',
  };

  const titleStyle = {
    color: 'white',
    fontSize: '1.25rem',
    fontWeight: 'bold',
    margin: 0,
    textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
  };

  const durationStyle = {
    color: '#f97316',
    fontWeight: '600',
    fontSize: '0.875rem',
    margin: '0.75rem 0 0.5rem 0',
  };

  const subtitleStyle = {
    color: '#374151',
    fontSize: '0.875rem',
    margin: '0.5rem 0 1rem 0',
    lineHeight: '1.4',
  };

  const buttonStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    backgroundColor: '#f97316',
    color: 'white',
    padding: '0.75rem 1rem',
    borderRadius: '9999px',
    fontSize: '0.875rem',
    fontWeight: '600',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    width: '100%',
    marginTop: 'auto',
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'white' }}>
      {/* Hero Section */}
      <ListingPageHeroBanner />

      <TravelPerfection />

      <Article />

      {/* Upcoming Trips Banner */}
      <section
        style={{
          paddingTop: '3rem',
          paddingBottom: '3rem',
          backgroundImage:
            "url('https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
          margin: '2rem 0rem',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
          }}
        ></div>
        <div style={{ position: 'relative', zIndex: 10, textAlign: 'center' }}>
          <h2
            style={{
              fontSize: '3rem',
              fontWeight: 'bold',
              color: 'white',
              marginBottom: '1rem',
              fontFamily: 'cursive',
            }}
          >
            Upcoming Trips
          </h2>
        </div>
      </section>

      {/* domestic trips */}

      <div className="relative">
        {/* Background Section */}
        <section
          className="relative h-[300px] pt-12 pb-4 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')",
          }}
        >
          {/* Background Overlay */}
          <div className="absolute inset-0 z-10"></div>

          {/* Section Header */}
          <div className="relative z-20 max-w-7xl mx-auto px-4 text-center pt-8">
            <h2 className="text-4xl font-bold text-white m-0 drop-shadow-md font-cursive">
              Domestic Trips
            </h2>
          </div>
        </section>

        {/* Cards Section with Horizontal Scroll */}
        <div className="relative -mt-[150px] z-30 max-w-7xl mx-auto px-4 pb-12">
          {/* Navigation Arrows Container */}
          <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-2 md:px-4 mr-2 ml-2">
            {/* Left Arrow */}
            <button
              onClick={() => domesticScroll.scrollCards('left')}
              className="bg-white/90 hover:bg-white text-gray-800 p-2 md:p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 active:scale-95 z-40"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
            </button>

            {/* Right Arrow */}
            <button
              onClick={() => domesticScroll.scrollCards('right')}
              className="bg-white/90 hover:bg-white text-gray-800 p-2 md:p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 active:scale-95 z-40 "
              aria-label="Scroll right"
            >
              <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
            </button>
          </div>

          <div
            ref={domesticScroll.containerRef}
            className={`flex overflow-x-auto gap-6 py-4 scroll-smooth snap-x snap-mandatory scrollbar-hide  ${
              domesticScroll.isDragging ? 'cursor-grabbing' : 'cursor-grab'
            } select-none`}
            style={{
              WebkitOverflowScrolling: 'touch',
              scrollBehavior: 'smooth',
              userSelect: 'none',
              WebkitUserSelect: 'none',
              MozUserSelect: 'none',
              msUserSelect: 'none',
            }}
            onMouseDown={domesticScroll.handleMouseDown}
            onMouseMove={domesticScroll.handleMouseMove}
            onMouseUp={domesticScroll.handleMouseUp}
            onMouseLeave={domesticScroll.handleMouseLeave}
          >
            {domesticTrips.map(trip => (
              <div
                key={trip.id}
                className="
         flex-none 
         w-52 sm:w-56 md:w-60 lg:w-64 
         flex flex-col 
         bg-white rounded-2xl shadow-lg 
         transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl 
         select-none snap-start
       "
              >
                {/* Image container with bottom title overlay */}
                <div className="relative w-full h-72 rounded-2xl overflow-hidden">
                  <img src={trip.image} alt={trip.title} className="w-full h-full object-cover" />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                    <h3 className="text-lg md:text-xl font-semibold text-white text-center drop-shadow-md">
                      {trip.title}
                    </h3>
                  </div>
                </div>

                {/* Content below image */}
                <div className="flex flex-col flex-grow p-4 ">
                  <p className="text-orange-500 font-semibold text-sm">{trip.duration}</p>
                  <p className="text-gray-600 text-sm flex-grow mt-1">{trip.subtitle}</p>

                  {/* Buttons area */}
                  <div className="mt-4 flex items-center space-x-2">
                    <Phone className="w-6 h-6" />
                    {/* Primary button */}
                    <button
                      className="
               flex-1 flex items-center justify-center gap-2 
               bg-orange-500 text-white px-2 py-2 rounded-full 
               text-sm font-semibold transition-colors duration-300 
               hover:bg-orange-600
             "
                    >
                      <span>{trip.buttonText || 'Request Callback'}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* International Trips */}
      <div className="relative">
        {/* Background Section */}
        <section
          className="relative h-[300px] pt-12 pb-4 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')",
          }}
        >
          {/* Background Overlay */}
          <div className="absolute inset-0 z-10"></div>
          {/* Section Header */}
          <div className="relative z-20 max-w-7xl mx-auto px-4 text-center pt-8">
            <h2 className="text-4xl font-bold text-white m-0 drop-shadow-md font-cursive">
              International Trips
            </h2>
          </div>
        </section>
        {/* Cards Section with Horizontal Scroll */}
        <div className="relative -mt-[150px] z-30 max-w-7xl mx-auto px-4 pb-12">
          {/* Navigation Arrows Container */}
          <div className="absolute  inset-y-0 left-0 right-0 flex items-center justify-between px-2 md:px-4 mr-2 ml-2">
            {/* Left Arrow */}
            <button
              onClick={() => internationalScroll.scrollCards('left')}
              className="bg-white/90 hover:bg-white text-gray-800 p-2 md:p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 active:scale-95 z-40"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
            </button>
            {/* Right Arrow */}
            <button
              onClick={() => internationalScroll.scrollCards('right')}
              className="bg-white/90 hover:bg-white text-gray-800 p-2 md:p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 active:scale-95 z-40 "
              aria-label="Scroll right"
            >
              <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
            </button>
          </div>
          <div
            ref={internationalScroll.containerRef}
            className={`flex overflow-x-auto gap-6 py-4 scroll-smooth snap-x snap-mandatory scrollbar-hide  ${
              internationalScroll.isDragging ? 'cursor-grabbing' : 'cursor-grab'
            } select-none`}
            style={{
              WebkitOverflowScrolling: 'touch',
              scrollBehavior: 'smooth',
              userSelect: 'none',
              WebkitUserSelect: 'none',
              MozUserSelect: 'none',
              msUserSelect: 'none',
            }}
            onMouseDown={internationalScroll.handleMouseDown}
            onMouseMove={internationalScroll.handleMouseMove}
            onMouseUp={internationalScroll.handleMouseUp}
            onMouseLeave={internationalScroll.handleMouseLeave}
          >
            {internationalTrips.map(trip => (
              <div
                key={trip.id}
                className="flex-none w-52 sm:w-56 md:w-60 lg:w-64 flex flex-col bg-white rounded-2xl shadow-lg transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl select-none snap-start"
              >
                {/* Image container with bottom title overlay */}
                <div className="relative w-full h-72 rounded-2xl overflow-hidden">
                  <img src={trip.image} alt={trip.title} className="w-full h-full object-cover" />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                    <h3 className="text-lg md:text-xl font-semibold text-white text-center drop-shadow-md">
                      {trip.title}
                    </h3>
                  </div>
                </div>
                {/* Content below image */}
                <div className="flex flex-col flex-grow p-4 ">
                  <p className="text-orange-500 font-semibold text-sm">{trip.duration}</p>
                  <p className="text-gray-600 text-sm flex-grow mt-1">{trip.subtitle}</p>
                  {/* Buttons area */}
                  <div className="mt-4 flex items-center space-x-2">
                    <Phone className="w-6 h-6" />
                    {/* Primary button */}
                    <button className="flex-1 flex items-center justify-center gap-2 bg-orange-500 text-white px-2 py-2 rounded-full text-sm font-semibold transition-colors duration-300 hover:bg-orange-600">
                      <span>{trip.buttonText || 'Request Callback'}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Honeymoon Special Tours */}
      <div className="relative">
        {/* Background Section */}
        <section
          className="relative h-[300px] pt-12 pb-4 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')",
          }}
        >
          {/* Background Overlay */}
          <div className="absolute inset-0 z-10"></div>
          {/* Section Header */}
          <div className="relative z-20 max-w-7xl mx-auto px-4 text-center pt-8">
            <h2 className="text-4xl font-bold text-white m-0 drop-shadow-md font-cursive">
              Honeymoon <span className="text-pink-300">Special Tours</span>
            </h2>
            <p className="text-white text-lg mt-2 drop-shadow">Where forever begins... Together!</p>
            <div className="inline-block bg-pink-500 text-white px-6 py-2 rounded-full mt-4 font-bold shadow-lg">
              Up to 40% Off
            </div>
          </div>
        </section>
        {/* Cards Section with Horizontal Scroll */}
        <div className="relative -mt-[150px] z-30 max-w-7xl mx-auto px-4 pb-12">
          {/* Navigation Arrows Container */}
          <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-2 md:px-4 mr-2 ml-2">
            {/* Left Arrow */}
            <button
              onClick={() => honeymoonScroll.scrollCards('left')}
              className="bg-white/90 hover:bg-white text-gray-800 p-2 md:p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 active:scale-95 z-40"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
            </button>
            {/* Right Arrow */}
            <button
              onClick={() => honeymoonScroll.scrollCards('right')}
              className="bg-white/90 hover:bg-white text-gray-800 p-2 md:p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 active:scale-95 z-40 "
              aria-label="Scroll right"
            >
              <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
            </button>
          </div>
          <div
            ref={honeymoonScroll.containerRef}
            className={`flex overflow-x-auto gap-6 py-4 scroll-smooth snap-x snap-mandatory scrollbar-hide  ${
              honeymoonScroll.isDragging ? 'cursor-grabbing' : 'cursor-grab'
            } select-none`}
            style={{
              WebkitOverflowScrolling: 'touch',
              scrollBehavior: 'smooth',
              userSelect: 'none',
              WebkitUserSelect: 'none',
              MozUserSelect: 'none',
              msUserSelect: 'none',
            }}
            onMouseDown={honeymoonScroll.handleMouseDown}
            onMouseMove={honeymoonScroll.handleMouseMove}
            onMouseUp={honeymoonScroll.handleMouseUp}
            onMouseLeave={honeymoonScroll.handleMouseLeave}
          >
            {honeymoonTrips.map(trip => (
              <div
                key={trip.id}
                className="flex-none w-52 sm:w-56 md:w-60 lg:w-64 flex flex-col bg-white rounded-2xl shadow-lg transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl select-none snap-start"
              >
                {/* Image container with bottom title overlay */}
                <div className="relative w-full h-72  rounded-2xl overflow-hidden">
                  <img src={trip.image} alt={trip.title} className="w-full h-full object-cover" />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                    <h3 className="text-lg md:text-xl font-semibold text-white text-center drop-shadow-md">
                      {trip.title}
                    </h3>
                  </div>
                </div>
                {/* Content below image */}
                <div className="flex flex-col flex-grow p-4 ">
                  <p className="text-orange-500 font-semibold text-sm">{trip.duration}</p>
                  <p className="text-gray-600 text-sm flex-grow mt-1">{trip.subtitle}</p>
                  {/* Buttons area */}
                  <div className="mt-4 flex items-center space-x-2">
                    <Phone className="w-6 h-6" />
                    {/* Primary button */}
                    <button className="flex-1 flex items-center justify-center gap-2 bg-orange-500 text-white px-2 py-2 rounded-full text-sm font-semibold transition-colors duration-300 hover:bg-orange-600">
                      <span>Request Callback</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Why Demandstu tours Section */}
      <section style={{ paddingTop: '3rem', paddingBottom: '3rem', backgroundColor: '#F97316' }}>
        <div style={containerStyle}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '2rem',
              alignItems: 'center',
            }}
          >
            <div>
              <h3
                style={{
                  fontSize: '2.875rem',
                  fontWeight: 'bold',
                  marginBottom: '1rem',
                  color: 'white',
                }}
                className="text-center sm:text-left"
              >
                Why Demandsetu tours ?
              </h3>
              <h5
                style={{
                  marginBottom: '1.5rem',
                  fontSize: '1.7rem',
                  fontWeight: 'bold',
                  color: 'white',
                }}
              >
                We have experience to deal with metropolitan cities with 150+ ground team suppliers.
              </h5>
              {/* <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <div
                    style={{
                      width: '0.5rem',
                      height: '0.5rem',
                      backgroundColor: '#f97316',
                      borderRadius: '50%',
                      marginTop: '0.5rem',
                    }}
                  ></div>
                  <div>
                    <h4 style={{ fontWeight: '600', margin: '0 0 0.25rem 0' }}>WHAT WE OFFER</h4>
                    <p style={{ fontSize: '0.875rem', color: '#4b5563', margin: 0 }}>
                      Demandstu Tours
                    </p>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <div
                    style={{
                      width: '0.5rem',
                      height: '0.5rem',
                      backgroundColor: '#f97316',
                      borderRadius: '50%',
                      marginTop: '0.5rem',
                    }}
                  ></div>
                  <div>
                    <h4 style={{ fontWeight: '600', margin: '0 0 0.25rem 0' }}>OUR SERVICES</h4>
                    <p style={{ fontSize: '0.875rem', color: '#4b5563', margin: 0 }}>We offer</p>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <div
                    style={{
                      width: '0.5rem',
                      height: '0.5rem',
                      backgroundColor: '#f97316',
                      borderRadius: '50%',
                      marginTop: '0.5rem',
                    }}
                  ></div>
                  <div>
                    <h4 style={{ fontWeight: '600', margin: '0 0 0.25rem 0' }}>
                      TRAVEL DESTINATIONS
                    </h4>
                    <p style={{ fontSize: '0.875rem', color: '#4b5563', margin: 0 }}>
                      Travel Destinations
                    </p>
                  </div>
                </div>
              </div> */}
            </div>

            <div style={{ textAlign: 'center' }}>
              <div style={{ display: 'inline-block' }}>
                <div
                  style={{
                    width: '8rem',
                    height: '8rem',
                    backgroundColor: '#fed7aa',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '1rem auto',
                  }}
                >
                  <div style={{ fontSize: '3.75rem' }}>🧑‍💼</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ListingPageFooterBanner />
      </section>

      {/* Footer */}
      <footer
        style={{
          backgroundColor: '#F97316',
          color: 'white',
          paddingTop: '2rem',
          paddingBottom: '2rem',
        }}
      >
        <div style={containerStyle}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '1.5rem',
              marginBottom: '1.5rem',
            }}
          >
            <a
              href="#"
              style={{
                width: '2.5rem',
                height: '2.5rem',
                backgroundColor: 'white',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textDecoration: 'none',
                transition: 'all 0.3s ease',
                transformOrigin: 'center',
              }}
              className="hover:scale-110 active:scale-95"
            >
              <Instagram className="w-5 h-5 text-black" />
            </a>
            <a
              href="#"
              style={{
                width: '2.5rem',
                height: '2.5rem',
                backgroundColor: 'white',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textDecoration: 'none',
                transition: 'all 0.3s ease',
                transformOrigin: 'center',
              }}
              className="hover:scale-110 active:scale-95"
            >
              <Facebook className="w-5 h-5 text-black" />
            </a>
            <a
              href="#"
              style={{
                width: '2.5rem',
                height: '2.5rem',
                backgroundColor: 'white',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textDecoration: 'none',
                transition: 'all 0.3s ease',
                transformOrigin: 'center',
              }}
              className="hover:scale-110 active:scale-95"
            >
              <Twitter className="w-5 h-5 text-black" />
            </a>
            <a
              href="#"
              style={{
                width: '2.5rem',
                height: '2.5rem',
                backgroundColor: 'white',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textDecoration: 'none',
                transition: 'all 0.3s ease',
                transformOrigin: 'center',
              }}
              className="hover:scale-110 active:scale-95"
            >
              <Linkedin className="w-5 h-5 text-black" />
            </a>
            <a
              href="#"
              style={{
                width: '2.5rem',
                height: '2.5rem',
                backgroundColor: 'white',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textDecoration: 'none',
                transition: 'all 0.3s ease',
                transformOrigin: 'center',
              }}
              className="hover:scale-110 active:scale-95"
            >
              <Youtube className="w-5 h-5 text-black" />
            </a>
          </div>
          <div style={{ textAlign: 'center', fontSize: '0.875rem', color: 'white' }}>
            <p style={{ margin: 0, fontWeight: 'bold' }}>
              © 2024 Demandstu Tours. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ListingPage;

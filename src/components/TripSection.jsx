import React from 'react';
import { ChevronLeft, ChevronRight, Phone, MapPin, Calendar, Star, Users, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { IMAGES } from '../constants/images';

const TripSection = ({
  title,
  backgroundImage,
  trips,
  scroll,
  cardKey = 'id',
  customTitleClass = '',
}) => {
  const navigate = useNavigate();
  console.log('trips', trips);
  // Array of static image URLs for different cards
  const cardImages = [
    "https://images.pexels.com/photos/17167745/pexels-photo-17167745.jpeg",
    "https://images.pexels.com/photos/28386075/pexels-photo-28386075.jpeg",
    "https://images.pexels.com/photos/570026/pexels-photo-570026.jpeg",
    "https://images.pexels.com/photos/1312464/pexels-photo-1312464.jpeg",
    "https://images.pexels.com/photos/17167745/pexels-photo-17167745.jpeg",
    "https://images.pexels.com/photos/28386075/pexels-photo-28386075.jpeg",
    "https://images.pexels.com/photos/570026/pexels-photo-570026.jpeg",
    "https://images.pexels.com/photos/1312464/pexels-photo-1312464.jpeg",
    "https://images.pexels.com/photos/17167745/pexels-photo-17167745.jpeg",
    "https://images.pexels.com/photos/28386075/pexels-photo-28386075.jpeg",
    "https://images.pexels.com/photos/1312464/pexels-photo-1312464.jpeg",
    "https://images.pexels.com/photos/17167745/pexels-photo-17167745.jpeg",
    "https://images.pexels.com/photos/28386075/pexels-photo-28386075.jpeg",
    "https://images.pexels.com/photos/570026/pexels-photo-570026.jpeg",
    "https://images.pexels.com/photos/1312464/pexels-photo-1312464.jpeg",
    "https://images.pexels.com/photos/17167745/pexels-photo-17167745.jpeg",
    "https://images.pexels.com/photos/28386075/pexels-photo-28386075.jpeg",
    "https://images.pexels.com/photos/1312464/pexels-photo-1312464.jpeg"
  ];

  const handleCardClick = (tripId) => {
    navigate(`/product/${tripId}`);
  };

  const handleButtonClick = (e, tripId) => {
    e.stopPropagation(); // Prevent the card click event
    navigate(`/product/${tripId}`);
  };

  return (
    <div className="relative">
      <section
        className="relative h-[300px] bg-cover bg-center pb-4 pt-12"
        style={{ backgroundImage: `url('https://images.pexels.com/photos/17167745/pexels-photo-17167745.jpeg')` }}
      //  style={{ backgroundImage: `url('${backgroundImage}')` }}
        
      >
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/40 to-black/20"></div>
        <div className="relative z-20 mx-auto max-w-full px-4 lg:px-8 pt-8 text-center">
          <h2
            className={
              customTitleClass
                ? customTitleClass
                : 'font-cursive m-0 text-4xl font-bold text-white drop-shadow-md'
            }
          >
            {title}
          </h2>
          <p className="mt-2 text-lg text-white/90">
            Discover amazing packages for your next adventure
          </p>
        </div>
      </section>
      
      <div className="relative z-30 mx-auto -mt-[150px] max-w-full px-4 lg:px-8 pb-16">
        {/* Navigation Arrows */}
        <div className="absolute inset-y-0 left-0 right-0 ml-2 mr-2 flex items-center justify-between px-2 md:px-4">
          <button
            onClick={() => scroll.scrollCards('left')}
            className="z-40 rounded-full bg-white/90 p-3 text-gray-800 shadow-lg transition-all duration-300 hover:bg-white hover:shadow-xl active:scale-95 md:p-4"
            aria-label="Scroll left"
          >
            <ChevronLeft className="h-6 w-6 md:h-8 md:w-8" />
          </button>
          <button
            onClick={() => scroll.scrollCards('right')}
            className="z-40 rounded-full bg-white/90 p-3 text-gray-800 shadow-lg transition-all duration-300 hover:bg-white hover:shadow-xl active:scale-95 md:p-4"
            aria-label="Scroll right"
          >
            <ChevronRight className="h-6 w-6 md:h-8 md:w-8" />
          </button>
        </div>
        
        {/* Package Cards */}
        <div
          ref={scroll.containerRef}
          className={`flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth py-3 scrollbar-hide ${
            scroll.isDragging ? 'cursor-grabbing' : 'cursor-grab'
          } select-none`}
          style={{
            WebkitOverflowScrolling: 'touch',
            scrollBehavior: 'smooth',
            userSelect: 'none',
            WebkitUserSelect: 'none',
            MozUserSelect: 'none',
            msUserSelect: 'none',
          }}
          onMouseDown={scroll.handleMouseDown}
          onMouseMove={scroll.handleMouseMove}
          onMouseUp={scroll.handleMouseUp}
          onMouseLeave={scroll.handleMouseLeave}
        >
          {trips?.map((trip, index) => (
            <div
              key={trip[cardKey]}
              onClick={() => handleCardClick(trip.id)}
              className="group flex w-72 flex-none cursor-pointer select-none snap-start flex-col rounded-xl bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:w-80 md:w-84 lg:w-88 xl:w-96 relative active:scale-95"
            >
              {/* Click indicator - subtle overlay */}
              <div className="absolute inset-0 rounded-xl bg-orange-500/0 group-hover:bg-orange-500/5 transition-all duration-300 pointer-events-none" />
              
              {/* Click anywhere hint - more prominent */}
              <div className="absolute top-3 right-3 bg-orange-500 text-white text-xs font-medium px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none shadow-lg">
                Click anywhere to view
              </div>
              
              {/* Image Section */}
              <div className="relative h-56 w-full overflow-hidden rounded-t-xl">
                <img
                  src={cardImages[index % cardImages.length]}
                  //src={trip.image || IMAGES.HIGH_QUALITY.MOUNTAIN_1}
                  alt={trip.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                
                {/* Overlay with package info */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent">
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <div className="flex items-center justify-between text-white">
                      <div className="flex items-center gap-1.5">
                        <Star className="h-3.5 w-3.5 text-yellow-400 fill-current" />
                        <span className="text-xs font-medium">4.8</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-3.5 w-3.5" />
                        <span className="text-xs font-medium">Group</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Duration Badge */}
                <div className="absolute top-3 left-3 rounded-full bg-orange-500 px-2 py-1 text-xs font-semibold text-white shadow-md">
                  {trip.duration || '3D/2N'}
                </div>
                
                {/* Price Badge (if available) */}
                {trip.price && (
                  <div className="absolute top-3 right-3 rounded-full bg-green-500 px-2 py-1 text-xs font-semibold text-white shadow-md">
                    ₹{trip.price}
                  </div>
                )}
              </div>
              
              {/* Content Section */}
              <div className="flex flex-grow flex-col p-4 relative z-10">
                {/* Package Title */}
                <h3 className="mb-2 text-lg font-bold text-gray-800 line-clamp-2 group-hover:text-orange-600 transition-colors duration-300">
                  {trip.title}
                </h3>
                
                {/* Package Details */}
                <div className="mb-3 space-y-1.5 text-sm text-gray-600">
                  {trip.subtitle && (
                    <div className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-orange-500" />
                      <span className="line-clamp-1 text-xs">{trip.subtitle}</span>
                    </div>
                  )}
                  
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-orange-500" />
                    <span className="text-xs">{trip.duration || '3 Days / 2 Nights'}</span>
                  </div>
                  
                  {/* Additional features if available */}
                  {trip.features && (
                    <div className="flex flex-wrap gap-1.5 pt-1.5">
                      {trip.features.slice(0, 3).map((feature, index) => (
                        <span 
                          key={index}
                          className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                
                {/* Action Buttons */}
                <div className="mt-auto space-y-2">
                  {/* Primary CTA Button - Now properly clickable */}
                  <button
                    onClick={(e) => handleButtonClick(e, trip.id)}
                    className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 px-4 py-2.5 font-semibold text-white transition-all duration-300 hover:from-orange-600 hover:to-orange-700 hover:shadow-md active:scale-95 relative z-20 text-sm"
                  >
                    <span>View Details</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </button>
                  
                  {/* Secondary Action */}
                  <div className="flex items-center justify-center gap-1.5 text-xs text-gray-500">
                    <Phone className="h-3.5 w-3.5" />
                    <span>Call for Customization</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* View All Button */}
        {trips && trips.length > 0 && (
          <div className="mt-8 text-center">
            <button className="rounded-full border-2 border-orange-500 px-8 py-3 font-semibold text-orange-500 transition-all duration-300 hover:bg-orange-500 hover:text-white hover:shadow-lg">
              View All {title}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TripSection;

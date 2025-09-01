import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Grid, Eye } from 'lucide-react';

const HotelImageCarousel = ({ 
  hotelImages = [], 
  roomImages = [], 
  hotelName = 'Hotel',
  onViewAllImages 
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  // Combine hotel and room images
  const allImages = [...hotelImages, ...roomImages];
  
  if (!allImages || allImages.length === 0) {
    return (
      <div className="w-full h-64 bg-gray-200 rounded-xl flex items-center justify-center">
        <span className="text-gray-500">No images available</span>
      </div>
    );
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % allImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
  };

  const goToImage = (index) => {
    setCurrentImageIndex(index);
  };

  const isHotelImage = (index) => index < hotelImages.length;
  const isRoomImage = (index) => index >= hotelImages.length;

  return (
    <div className="relative w-full">
      {/* Main Image Container - More Compact */}
      <div className="relative w-full h-48 md:h-56 rounded-xl overflow-hidden shadow-lg border border-gray-200">
        <img
          src={allImages[currentImageIndex]}
          alt={`${hotelName} - Image ${currentImageIndex + 1}`}
          className="w-full h-full object-cover"
        />
        
        {/* Image Type Badge */}
        <div className="absolute top-2 left-2">
          <div className={`px-2 py-1 rounded-full text-xs font-bold text-white shadow-md ${
            isHotelImage(currentImageIndex) 
              ? 'bg-orange-500' 
              : 'bg-blue-500'
          }`}>
            {isHotelImage(currentImageIndex) ? 'Hotel' : 'Room'}
          </div>
        </div>

        {/* Image Counter */}
        <div className="absolute top-2 right-2 bg-black/70 text-white px-2 py-1 rounded-full text-xs font-medium shadow-md">
          {currentImageIndex + 1} / {allImages.length}
        </div>

        {/* Navigation Arrows */}
        {allImages.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-1.5 rounded-full shadow-md transition-all duration-200 hover:scale-110"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-1.5 rounded-full shadow-md transition-all duration-200 hover:scale-110"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}

        {/* View All Images Button */}
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2">
          <button
            onClick={onViewAllImages}
            className="bg-white/90 hover:bg-white text-gray-800 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 hover:scale-105 flex items-center gap-1.5 shadow-md border border-gray-200"
          >
            <Grid className="w-3 h-3" />
            View All Images
          </button>
        </div>
      </div>

      {/* Compact Image Dots Navigation */}
      {allImages.length > 1 && (
        <div className="flex justify-center mt-2 mb-4">
          <div className="inline-flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2 py-1.5 rounded-full shadow-sm border border-gray-200">
            {allImages.map((_, index) => (
              <button
                key={index}
                onClick={() => goToImage(index)}
                className={`w-2 h-2 rounded-full transition-all duration-200 ${
                  index === currentImageIndex
                    ? isHotelImage(index) 
                      ? 'bg-orange-500 scale-110' 
                      : 'bg-blue-500 scale-110'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>
      )}


    </div>
  );
};

export default HotelImageCarousel; 
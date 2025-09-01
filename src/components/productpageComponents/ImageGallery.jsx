import React, { useState } from 'react';
import { Grid, Eye } from 'lucide-react';

const ImageGallery = ({ images = [], hotelName = 'Hotel', onViewAll }) => {
  const [selectedImage, setSelectedImage] = useState(0);
  
  console.log('ImageGallery rendered with:', { 
    images: images, 
    hotelName: hotelName, 
    imagesLength: images?.length,
    imagesType: typeof images,
    imagesIsArray: Array.isArray(images),
    firstImage: images?.[0]
  });
  
  // Ensure we have at least one image
  if (!images || images.length === 0) {
    console.log('No images available, showing placeholder');
    return (
      <div className="w-full h-48 bg-gray-200 rounded-lg flex items-center justify-center">
        <span className="text-gray-500">No images available</span>
      </div>
    );
  }

  // Get the main image and grid images
  const mainImage = images[selectedImage] || images[0];
  const gridImages = images.slice(0, 4); // Show first 4 images in grid
  
  // Fill remaining grid slots with placeholder if needed
  while (gridImages.length < 4) {
    gridImages.push(images[0]); // Repeat first image as placeholder
  }

  return (
    <div className="w-full">
      
      {/* Simple test layout */}
      <div className="flex gap-3">
        {/* Large Main Image - Left Side */}
        <div className="flex-1 relative">
          <img
            src={mainImage}
            alt={`${hotelName} - Main view`}
            className="w-full h-64 md:h-80 rounded-lg object-cover shadow-lg border-2 border-blue-500"
          />
          {/* Image counter overlay */}
          <div className="absolute top-3 right-3 bg-black/70 text-white px-2 py-1 rounded-full text-xs font-medium">
            {selectedImage + 1} / {images.length}
          </div>
        </div>

        {/* Right Grid - 2x2 Layout */}
        <div className="w-32 md:w-40 flex flex-col gap-2">
          {gridImages.map((image, index) => (
            <div
              key={index}
              className={`relative cursor-pointer transition-all duration-200 hover:scale-105 border-2 border-green-500 ${
                selectedImage === index ? 'ring-2 ring-orange-500' : ''
              }`}
              onClick={() => setSelectedImage(index)}
            >
              <img
                src={image}
                alt={`${hotelName} - View ${index + 1}`}
                className="w-full h-20 md:h-24 rounded-lg object-cover shadow-md"
              />
              
              {/* Overlay for the bottom-right image with "View All Images" button */}
              {index === 3 && images.length > 4 && (
                <div className="absolute inset-0 bg-black/50 rounded-lg flex items-center justify-center">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onViewAll && onViewAll();
                    }}
                    className="bg-white text-gray-800 px-2 py-1 rounded text-xs font-medium flex items-center gap-1 hover:bg-gray-100 transition-colors"
                  >
                    <Grid className="w-3 h-3" />
                    View All
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* View All Images Button - Full Width Below */}
      {images.length > 4 && (
        <div className="mt-3">
          <button
            onClick={onViewAll}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
          >
            <Eye className="w-4 h-4" />
            View All {images.length} Images
          </button>
        </div>
      )}
    </div>
  );
};

export default ImageGallery;

import React, { useState } from 'react';
import { Grid, Eye, ChevronLeft, ChevronRight } from 'lucide-react';

const PackageImageGallery = ({ images = [], containerClassName = '' }) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [imageErrors, setImageErrors] = useState(new Set());
  
  console.log('PackageImageGallery rendered with:', { 
    images: images, 
    imagesLength: images?.length,
    imagesType: typeof images,
    imagesIsArray: Array.isArray(images),
    firstImage: images?.[0]
  });
  
  // Filter out images that failed to load
  const validImages = images.filter((image, index) => !imageErrors.has(index));
  
  // Ensure we have at least one image
  if (!validImages || validImages.length === 0) {
    console.log('No valid package images available, showing placeholder');
    return (
      <div className={`w-full h-64 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center ${containerClassName}`}>
        <div className="text-center">
          <div className="text-gray-400 text-6xl mb-2">📸</div>
          <span className="text-gray-500">No images available for this package</span>
          <div className="mt-2 text-xs text-gray-400">
            Debug: Received {images?.length || 0} images, {imageErrors.size} failed to load
          </div>
        </div>
      </div>
    );
  }

  // Get the main image and grid images
  const mainImage = validImages[selectedImage] || validImages[0];
  const gridImages = validImages.slice(0, 4); // Show first 4 images in grid
  
  // Fill remaining grid slots with placeholder if needed
  while (gridImages.length < 4) {
    gridImages.push(validImages[0]); // Repeat first image as placeholder
  }

  // Navigation handlers
  const nextImage = () => setSelectedImage(prev => (prev + 1) % validImages.length);
  const prevImage = () => setSelectedImage(prev => (prev - 1 + validImages.length) % validImages.length);

  // Handle image load errors
  const handleImageError = (index) => {
    setImageErrors(prev => new Set([...prev, index]));
    console.log(`Image ${index} failed to load:`, images[index]);
  };

  return (
    <div className={`relative mx-auto w-full select-none ${containerClassName}`}>
      {/* Main Large Image with Navigation */}
      <div className="relative overflow-hidden rounded-xl">
        <img
          src={mainImage}
          alt={`Package Image ${selectedImage + 1}`}
          className="h-64 w-full object-cover sm:h-80 md:h-[28rem] transition-all duration-300"
          draggable="false"
          onError={() => handleImageError(selectedImage)}
        />
        
        {/* Image counter overlay */}
        <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-medium">
          {selectedImage + 1} / {validImages.length}
        </div>
        
        {/* Left Arrow */}
        <button
          className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/80 p-2 text-gray-800 shadow-md transition-all duration-200 hover:bg-white hover:scale-110"
          onClick={prevImage}
          aria-label="Previous image"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        
        {/* Right Arrow */}
        <button
          className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/80 p-2 text-gray-800 shadow-md transition-all duration-200 hover:bg-white hover:scale-110"
          onClick={nextImage}
          aria-label="Next image"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>

      {/* Grid of Thumbnail Images Below */}
      <div className="mt-4 grid grid-cols-4 gap-3">
        {gridImages.map((image, index) => (
          <div
            key={index}
            className={`relative cursor-pointer transition-all duration-200 hover:scale-105 rounded-lg overflow-hidden ${
              selectedImage === index ? 'ring-2 ring-orange-500 ring-offset-2' : 'ring-1 ring-gray-200'
            }`}
            onClick={() => setSelectedImage(index)}
          >
            <img
              src={image}
              alt={`Package thumbnail ${index + 1}`}
              className="w-full h-20 md:h-24 object-cover"
              onError={() => handleImageError(index)}
            />
            
            {/* Overlay for the last image with "View All" button if more than 4 images */}
            {index === 3 && validImages.length > 4 && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    // You can add a modal here to show all images
                    console.log('View all package images clicked');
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

      {/* Navigation Dots */}
      {validImages.length > 1 && (
        <div className="mt-4 flex justify-center gap-2">
          {validImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(index)}
              className={`h-2 w-2 rounded-full transition-all duration-200 ${
                selectedImage === index ? 'bg-orange-500 scale-125' : 'bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Go to image ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default PackageImageGallery;


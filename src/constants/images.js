// Centralized image constants for the application
// Replace Unsplash URLs with better alternatives

export const IMAGES = {
  // Hero and Banner Images
  HERO_MOUNTAIN: '/mountain.webp', // Your existing image
  HERO_BACKGROUND: '/img/background-1.jpg', // Your existing image
  
  // Travel Destination Images
  HIMACHAL: '/img/himachal1.jpg', // Your existing image
  LADAKH: '/img/ladakh.jpg', // Your existing image
  KASHMIR: '/img/kashmir.jpg', // Your existing image
  GOA: '/img/goa.jpg', // Your existing image
  
  // Hotel Images
  HOTEL_DEFAULT: '/img/hotel-default.jpg', // Replace with your hotel image
  HOTEL_LUXURY: '/img/hotel-luxury.jpg', // Replace with your luxury hotel image
  
  // Vehicle Images
  CAR_SEDAN: '/img/car-sedan.jpg', // Replace with your car image
  CAR_SUV: '/img/car-suv.jpg', // Replace with your SUV image
  CAR_TEMPO: '/img/car-tempo.jpg', // Replace with your tempo image
  
  // Nature and Landscape Images
  MOUNTAIN_LANDSCAPE: '/img/mountain-landscape.jpg', // Replace with your mountain image
  BEACH_LANDSCAPE: '/img/beach-landscape.jpg', // Replace with your beach image
  FOREST_LANDSCAPE: '/img/forest-landscape.jpg', // Replace with your forest image
  
  // Activity Images
  ADVENTURE: '/img/adventure.jpg', // Replace with your adventure image
  CULTURAL: '/img/cultural.jpg', // Replace with your cultural image
  RELAXATION: '/img/relaxation.jpg', // Replace with your relaxation image
  
  // Fallback Images (when no specific image is available)
  FALLBACK_TRAVEL: '/img/travel-fallback.jpg',
  FALLBACK_HOTEL: '/img/hotel-fallback.jpg',
  FALLBACK_VEHICLE: '/img/vehicle-fallback.jpg',
  
  // Background Images for Sections
  SECTION_BACKGROUND: '/img/section-bg.jpg',
  TESTIMONIAL_BACKGROUND: '/img/testimonial-bg.jpg',
  
  // High-Quality Alternative Images (Better than Unsplash)
  HIGH_QUALITY: {
    // Mountain and Nature Images
    MOUNTAIN_1: 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg',
    MOUNTAIN_2: 'https://images.pexels.com/photos/1287145/pexels-photo-1287145.jpeg',
    MOUNTAIN_3: 'https://images.pexels.com/photos/1287145/pexels-photo-1287145.jpeg',
    
    // Beach and Water Images
    BEACH_1: 'https://images.pexels.com/photos/3601425/pexels-photo-3601425.jpeg',
    BEACH_2: 'https://images.pexels.com/photos/3601425/pexels-photo-3601425.jpeg',
    BEACH_3: 'https://images.pexels.com/photos/3601425/pexels-photo-3601425.jpeg',
    
    // Hotel and Accommodation Images
    HOTEL_1: 'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg',
    HOTEL_2: 'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg',
    HOTEL_3: 'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg',
    
    // Vehicle and Transport Images
    CAR_1: 'https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg',
    CAR_2: 'https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg',
    CAR_3: 'https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg',
    
    // Adventure and Activity Images
    ADVENTURE_1: 'https://images.pexels.com/photos/1287145/pexels-photo-1287145.jpeg',
    ADVENTURE_2: 'https://images.pexels.com/photos/1287145/pexels-photo-1287145.jpeg',
    ADVENTURE_3: 'https://images.pexels.com/photos/1287145/pexels-photo-1287145.jpeg',
    
    // Cultural and Heritage Images
    CULTURAL_1: 'https://images.pexels.com/photos/1287145/pexels-photo-1287145.jpeg',
    CULTURAL_2: 'https://images.pexels.com/photos/1287145/pexels-photo-1287145.jpeg',
    CULTURAL_3: 'https://images.pexels.com/photos/1287145/pexels-photo-1287145.jpeg',
    
    // Romantic and Honeymoon Images
    ROMANTIC_1: 'https://images.pexels.com/photos/3601425/pexels-photo-3601425.jpeg',
    ROMANTIC_2: 'https://images.pexels.com/photos/3601425/pexels-photo-3601425.jpeg',
    ROMANTIC_3: 'https://images.pexels.com/photos/3601425/pexels-photo-3601425.jpeg',
  },
  
  // Alternative Free Stock Photo URLs (if you prefer online images)
  ONLINE_ALTERNATIVES: {
    // High-quality travel images from Pexels (free to use)
    MOUNTAIN_PEXELS: 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg',
    BEACH_PEXELS: 'https://images.pexels.com/photos/3601425/pexels-photo-3601425.jpeg',
    HOTEL_PEXELS: 'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg',
    CAR_PEXELS: 'https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg',
    
    // High-quality travel images from Pixabay (free to use)
    MOUNTAIN_PIXABAY: 'https://cdn.pixabay.com/photo/2015/06/19/21/24/avenue-815297_1280.jpg',
    BEACH_PIXABAY: 'https://cdn.pixabay.com/photo/2017/01/20/15/06/beach-1995464_1280.jpg',
    HOTEL_PIXABAY: 'https://cdn.pixabay.com/photo/2014/07/10/17/48/hotel-389256_1280.jpg',
    CAR_PIXABAY: 'https://cdn.pixabay.com/photo/2015/05/26/23/52/automobile-784595_1280.jpg',
  }
};

// Helper function to get image with fallback
export const getImage = (imagePath, fallbackType = 'FALLBACK_TRAVEL') => {
  if (imagePath && imagePath.startsWith('http')) {
    return imagePath; // Return external URLs as-is
  }
  
  if (imagePath && imagePath.startsWith('/')) {
    return imagePath; // Return local images as-is
  }
  
  // Return fallback image
  return IMAGES[fallbackType] || IMAGES.FALLBACK_TRAVEL;
};

// Helper function to get destination-specific image
export const getDestinationImage = (destination) => {
  const normalizedDest = destination?.toLowerCase().replace(/\s+/g, '');
  
  switch (normalizedDest) {
    case 'himachal':
      return IMAGES.HIMACHAL;
    case 'ladakh':
      return IMAGES.LADAKH;
    case 'kashmir':
      return IMAGES.KASHMIR;
    case 'goa':
      return IMAGES.GOA;
    default:
      return IMAGES.HIGH_QUALITY.MOUNTAIN_1; // Use high-quality mountain image as default
  }
};

// Helper function to get vehicle image
export const getVehicleImage = (vehicleType) => {
  const normalizedType = vehicleType?.toLowerCase();
  
  if (normalizedType?.includes('sedan')) return IMAGES.HIGH_QUALITY.CAR_1;
  if (normalizedType?.includes('suv')) return IMAGES.HIGH_QUALITY.CAR_2;
  if (normalizedType?.includes('tempo')) return IMAGES.HIGH_QUALITY.CAR_3;
  
  return IMAGES.HIGH_QUALITY.CAR_1; // Default to sedan
};

// Helper function to get theme-specific image
export const getThemeImage = (theme) => {
  const normalizedTheme = theme?.toLowerCase();
  
  switch (normalizedTheme) {
    case 'romantic':
      return IMAGES.HIGH_QUALITY.ROMANTIC_1;
    case 'adventure':
      return IMAGES.HIGH_QUALITY.ADVENTURE_1;
    case 'cultural':
      return IMAGES.HIGH_QUALITY.CULTURAL_1;
    case 'wildlife':
      return IMAGES.HIGH_QUALITY.ADVENTURE_2;
    default:
      return IMAGES.HIGH_QUALITY.MOUNTAIN_1;
  }
};

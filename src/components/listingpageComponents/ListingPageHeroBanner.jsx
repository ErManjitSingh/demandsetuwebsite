import { Mail, MapPin, Calendar, Users, Star } from 'lucide-react';
import { useState, useEffect } from 'react';
import ProductPageFilterBar from '../productpageComponents/ProductPageFilterBar';

// Destination-based image mapping system
const destinationImages = {
  'himachal': [
    '/himachal1.jpg',
    '/himachal2.jpg',
    '/himachal3.jpg',
    '/himachal4.jpg',
    '/himachal5.jpg',
    '/himachal6.jpg',
    '/himachal7.jpg',
    '/himachal8.jpg'
  ],
  'ladakh': [
    '/images/ladakh.jpg',
    '/mountain.webp',
    '/fog.webp',
    '/img11snow.webp',
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1920&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1920&auto=format&fit=crop&q=80'
  ],
  'thailand': [
    '/images/thailand.jpg',
    '/img8thailand.webp',
    '/img10.webp',
    'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1920&auto=format&fit=crop&q=80'
  ],
  'bali': [
    '/images/bali.jpg',
    '/img6bali.webp',
    '/beach.webp',
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1920&auto=format&fit=crop&q=80'
  ],
  'andaman': [
    '/images/andaman.jpg',
    '/beach.webp',
    'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1920&auto=format&fit=crop&q=80'
  ],
  'dubai': [
    '/images/dubai.jpg',
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1920&auto=format&fit=crop&q=80'
  ],
  'singapore': [
    '/images/singapore.jpg',
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1920&auto=format&fit=crop&q=80'
  ],
  'srilanka': [
    '/images/srilanka.jpg',
    'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1920&auto=format&fit=crop&q=80'
  ],
  'hongkong': [
    '/images/hongkong.jpg',
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1920&auto=format&fit=crop&q=80'
  ],
  'sikkim': [
    '/mountain.webp',
    '/fog.webp',
    '/himachal1.jpg',
    '/himachal2.jpg',
    '/img8fuji.webp',
    '/img11snow.webp',
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1920&auto=format&fit=crop&q=80'
  ]
};

// Fallback images for unknown destinations
const staticImages = [
  'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1920&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1920&auto=format&fit=crop&q=80'
];

const ListingPageHeroBanner = ({ title, images, destination, searchParams, packageData }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    guests: 2,
    travelDate: '',
    message: ''
  });
  // Smart image selection: backend images > destination images > fallback images
  const getDestinationImages = () => {
    console.log('🔍 getDestinationImages called with:', { images, destination });
    
    // First priority: Backend images if available
    if (Array.isArray(images) && images.length > 0) {
      console.log('✅ Using backend images:', images);
      return images;
    }
    
    // Second priority: Destination-specific images
    if (destination) {
      const normalizedDest = destination.toLowerCase().replace(/\s+/g, '').replace(/_/g, '');
      console.log('🔍 Normalized destination:', normalizedDest);
      const destImages = destinationImages[normalizedDest];
      if (destImages && destImages.length > 0) {
        console.log('✅ Using destination-specific images:', destImages);
        return destImages;
      } else {
        console.log('❌ No destination images found for:', normalizedDest);
        console.log('🔍 Available destinations:', Object.keys(destinationImages));
        console.log('🔍 Destination mapping:', destinationImages);
      }
    }
    
    // Fallback: Static images
    console.log('🔄 Using fallback static images');
    return staticImages;
  };

  const imagesToShow = getDestinationImages();

  // Dynamic destination-based titles and descriptions
  const getDestinationTitle = () => {
    console.log('🔍 getDestinationTitle called with destination:', destination);
    if (destination) {
      const normalizedDest = destination.toLowerCase().replace(/\s+/g, '').replace(/_/g, '');
      console.log('🔍 Normalized destination for title:', normalizedDest);
      const titles = {
        'himachal': 'Himachal Tour Packages',
        'ladakh': 'Ladakh Tour Packages',
        'thailand': 'Thailand Tour Packages',
        'bali': 'Bali Tour Packages',
        'andaman': 'Andaman Tour Packages',
        'dubai': 'Dubai Tour Packages',
        'singapore': 'Singapore Tour Packages',
        'srilanka': 'Sri Lanka Tour Packages',
        'hongkong': 'Hong Kong Tour Packages'
      };
      const title = titles[normalizedDest] || `${destination} Tour Packages`;
      console.log('✅ Selected title:', title);
      return title;
    }
    console.log('🔄 Using default title: Meghalaya Tour Packages');
    return 'Meghalaya Tour Packages';
  };

  const getDestinationDescription = () => {
    if (destination) {
      const normalizedDest = destination.toLowerCase().replace(/\s+/g, '').replace(/_/g, '');
      const descriptions = {
        'himachal': 'Discover the Scotland of the East with our curated tour packages',
        'ladakh': 'Experience the mystical landscapes and Buddhist culture of the Himalayas',
        'thailand': 'Explore the land of smiles with pristine beaches and rich culture',
        'bali': 'Discover the island of gods with tropical paradise and spiritual temples',
        'andaman': 'Experience pristine beaches and crystal clear waters of the islands',
        'dubai': 'Discover the city of gold with modern marvels and desert adventures',
        'singapore': 'Experience the perfect blend of culture, nature and urban life',
        'srilanka': 'Explore the pearl of the Indian Ocean with ancient temples and tea gardens',
        'hongkong': 'Discover the vibrant city where East meets West in perfect harmony'
      };
      return descriptions[normalizedDest] || `Discover amazing ${destination} with our curated tour packages`;
    }
    return 'Discover the Scotland of the East with our curated tour packages';
  };

  // Preload all images
  useEffect(() => {
    imagesToShow.forEach(src => {
      const img = new Image();
      img.src = src;
    });
  }, [imagesToShow]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex(prevIndex => (prevIndex + 1) % imagesToShow.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [imagesToShow.length]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Here you would typically send the data to your backend
    alert('Thank you! We will contact you soon.');
  };

  // Debug logging
  console.log('🔍 ListingPageHeroBanner render:', { 
    title, 
    images, 
    destination, 
    imagesToShow: imagesToShow.length,
    currentImageIndex,
    currentImage: imagesToShow[currentImageIndex],
    isLocalImage: imagesToShow[currentImageIndex]?.startsWith('/'),
    destinationImages: Object.keys(destinationImages),
    allImagesToShow: imagesToShow
  });

  return (
    <>
      <section className="relative min-h-[34rem] pt-30 md:pt-20">
        {/* Summary Bar - Overlayed inside the Hero, attached to navbar */}
        {searchParams && packageData && (
          <div className="absolute left-0 right-0 top-0 z-20 mt-16 md:mt-20">
            <ProductPageFilterBar 
              packageData={packageData}
              searchParams={searchParams}
              variant="listing"
            />
          </div>
        )}
        {/* Background Images with Carousel */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000 ease-in-out"
          style={{
            backgroundImage: `url('https://images.pexels.com/photos/33686332/pexels-photo-33686332.jpeg')`,
            backgroundPosition: 'center 20%',
          }}
          onError={(e) => {
            console.error('❌ Image failed to load:', imagesToShow[currentImageIndex]);
            // Fallback to next image
            setCurrentImageIndex((prev) => (prev + 1) % imagesToShow.length);
          }}
        />
        {/* Debug: Show current image info */}
        {console.log('🖼️ Current image:', imagesToShow[currentImageIndex], 'Index:', currentImageIndex)}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />
        
        {/* Navigation Dots */}
        <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2">
          {imagesToShow.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`h-3 w-3 rounded-full transition-all duration-300 ${
                index === currentImageIndex ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/75'
              }`}
            />
          ))}
        </div>

        <div className="relative z-10 flex h-full items-center px-4 lg:px-8">
          <div className="mx-auto mt-24 md:mt-28 w-full max-w-full">
          
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            {/* Left Side - Enhanced Content */}
            <div className="w-full text-left md:w-1/2">

              
              <h1 className="mb-4 text-3xl font-bold text-white drop-shadow-lg md:text-4xl lg:text-5xl">
                {title || getDestinationTitle()}
              </h1>
              
              <p className="mb-4 text-lg font-medium text-white/90 drop-shadow-md md:text-xl">
                {getDestinationDescription()}
              </p>
              

              
              {/* Buttons commented out for future use case */}
              {/* <div className="flex flex-wrap gap-4">
                <button className="rounded-full bg-orange-500 px-8 py-3 font-semibold text-white transition-all duration-300 hover:bg-orange-600 hover:shadow-lg active:scale-95">
                  View All Packages
                </button>
                <button className="rounded-full border-2 border-white/30 px-8 py-3 font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/10 hover:border-white/50">
                  Download Brochure
                </button>
              </div> */}
            </div>

            {/* Right Side - Compact Form (slightly smaller) */}
            <div className="w-full md:w-1/3">
              <div className="rounded-xl bg-white/95 p-3 shadow-xl backdrop-blur-sm border border-gray-100 mb-6 mt-4">
                <div className="mb-1.5 text-center">
                  <h3 className="text-base font-bold text-gray-800">Get Custom Quote</h3>
                  <p className="text-xs text-gray-500">Plan your perfect adventure</p>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-2.5">
                  <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-1 block text-sm font-medium text-gray-700">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 transition-all duration-300 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/20 text-sm hover:border-gray-400"
                        placeholder="Enter your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="mb-1 block text-sm font-medium text-gray-700">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 transition-all duration-300 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/20 text-sm"
                        placeholder="Enter your phone"
                      />
                    </div>
                  </div>
                  
                  <div>
                                                                                     <label htmlFor="email" className="mb-1 block text-sm font-medium text-gray-700">
                        Email Address *
                      </label>
                                          <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                                              className="w-full rounded-lg border border-gray-300 px-3 py-2.5 transition-all duration-300 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/20 text-sm"
                        placeholder="Enter your email"
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                    <div>
                      <label htmlFor="guests" className="mb-1 block text-sm font-medium text-gray-700">
                        Number of Guests
                      </label>
                      <select
                        id="guests"
                        name="guests"
                        value={formData.guests}
                        onChange={handleInputChange}
                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 transition-all duration-300 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/20 text-sm"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                          <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="travelDate" className="mb-1 block text-sm font-medium text-gray-700">
                        Preferred Travel Date
                      </label>
                      <input
                        type="date"
                        id="travelDate"
                        name="travelDate"
                        value={formData.travelDate}
                        onChange={handleInputChange}
                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 transition-all duration-300 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/20 text-sm"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="mb-1 block text-sm font-medium text-gray-700">
                      Special Requirements
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows="2"
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 transition-all duration-300 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/20 text-sm resize-none"
                      placeholder="Any special requests..."
                    />
                  </div>
                  
                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 px-4 py-3 text-sm font-semibold text-white transition-all duration-300 hover:from-orange-600 hover:to-orange-700 hover:shadow-xl active:scale-95"
                  >
                    <Mail className="h-4 w-4" />
                    Get Free Quote Now
                  </button>
                  
                  <p className="text-center text-xs text-gray-500 leading-tight px-0.5">
                    By submitting this form, you agree to our terms and privacy policy
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
};

export default ListingPageHeroBanner;

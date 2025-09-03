import React, { useState, useEffect, useRef } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { useDemand } from '../../contexts/DemandContext';
import { IMAGES, getDestinationImage, getThemeImage } from '../../constants/images';
import Footer from '../../components/Footer';

import ListingPageHeroBanner from '../../components/listingpageComponents/ListingPageHeroBanner';
import ProductPageFilterBar from '../../components/productpageComponents/ProductPageFilterBar';

import FAQAccordion from '../../components/FAQAccordion';
import TripSection from '../../components/TripSection';
import WhyDemandSetuSection from '../../components/WhyDemandSetuSection';
import Loader from '../../components/Loader';
import { MapPin, Calendar, Users, Star, ChevronLeft, ChevronRight, Phone } from 'lucide-react';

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
      const scrollAmount = direction === 'left' ? -400 : 400;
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
  const [searchParams] = useSearchParams();
  const { demands, loading, packages } = useDemand();
  const [currentDemand, setCurrentDemand] = useState(null);
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);

  // Extract search parameters from URL
  const searchDate = searchParams.get('date') || '';
  const searchGuests = parseInt(searchParams.get('guests')) || 1;
  const searchAdults = parseInt(searchParams.get('adults')) || 1;
  const searchChildren = parseInt(searchParams.get('children')) || 0;
  const searchTransport = searchParams.get('transport') || '';

  // Format date for display
  const formatSearchDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', { 
      day: '2-digit', 
      month: '2-digit', 
      year: 'numeric' 
    });
  };

  // Drag scroll for domestic section
  const domesticScroll = useDragScroll();

  // Simple pricing function using finalCosting from listing API
  const getPackagePrice = (pkg) => {
    if (!pkg) return { price: '0', priceNumber: 0 };
    
    try {
      const packageName = pkg.package?.packageName || 'Unknown Package';
      
      // Method 1: Use baseTotal from finalCosting (most accurate)
      if (pkg.finalCosting?.baseTotal) {
        const basePrice = Number(pkg.finalCosting.baseTotal);
        console.log(`Using finalCosting.baseTotal for ${packageName}: ${basePrice}`);
        
        return {
          price: basePrice.toLocaleString('en-IN'),
          priceNumber: basePrice
        };
      }
      
      // Method 2: Use website price from finalCosting if baseTotal not available
      if (pkg.finalCosting?.finalPrices?.website) {
        const websitePrice = Number(pkg.finalCosting.finalPrices.website);
        console.log(`Using finalCosting.finalPrices.website for ${packageName}: ${websitePrice}`);
        
        return {
          price: websitePrice.toLocaleString('en-IN'),
          priceNumber: websitePrice
        };
      }
      
      // Method 3: Calculate from breakdown if available
      if (pkg.finalCosting?.breakdown) {
        const breakdown = pkg.finalCosting.breakdown;
        const hotelCost = Number(breakdown.hotelCost) || 0;
        const transportCost = Number(breakdown.transportCost) || 0;
        const totalCost = hotelCost + transportCost;
        
        if (totalCost > 0) {
          console.log(`Calculated from breakdown for ${packageName}: Hotel ${hotelCost} + Transport ${transportCost} = ${totalCost}`);
          
          return {
            price: totalCost.toLocaleString('en-IN'),
            priceNumber: totalCost
          };
        }
      }
      
      // Final fallback
      console.log(`Using fallback price for ${packageName}: 12000`);
      return { price: '12,000', priceNumber: 12000 };
      
    } catch (error) {
      console.error('Error getting package price:', error);
      return { price: '12,000', priceNumber: 12000 };
    }
  };

  // Themed sections: use refs and plain functions for scroll state
  const themedRefs = useRef({});
  const getThemeRef = theme => {
    if (!themedRefs.current[theme]) {
      themedRefs.current[theme] = React.createRef();
    }
    return themedRefs.current[theme];
  };
  const themedScroll = {
    scrollCards: (theme, direction) => {
      const ref = themedRefs.current[theme]?.current;
      if (ref) {
        const scrollAmount = direction === 'left' ? -400 : 400;
        ref.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    },
    handleMouseDown: (theme, e) => {
      const ref = themedRefs.current[theme]?.current;
      if (!ref) return;
      ref.isDragging = true;
      ref.startX = e.pageX - ref.offsetLeft;
      ref.scrollLeft = ref.scrollLeft;
      ref.classList.add('select-none');
    },
    handleMouseMove: (theme, e) => {
      const ref = themedRefs.current[theme]?.current;
      if (!ref || !ref.isDragging) return;
      const x = e.pageX - ref.offsetLeft;
      const walk = (x - ref.startX) * 1.5;
      ref.scrollLeft = ref.scrollLeft - walk;
    },
    handleMouseUp: theme => {
      const ref = themedRefs.current[theme]?.current;
      if (!ref) return;
      ref.isDragging = false;
      ref.classList.remove('select-none');
    },
    handleMouseLeave: theme => {
      const ref = themedRefs.current[theme]?.current;
      if (!ref) return;
      ref.isDragging = false;
      ref.classList.remove('select-none');
    },
  };

  // Get state from slug (e.g., 'himachal' from 'himachal-tour-packages')
  let stateParam = null;
  if (slug) {
    stateParam = slug.split('-')[0];
  }
  console.log('🔍 ListingPage - URL params:', { country, slug, stateParam });
  console.log('🔍 ListingPage - Available packages:', packages?.length || 0);
  console.log('🔍 ListingPage - Available demands:', demands?.length || 0);

  // Find the current demand for this state
  useEffect(() => {
    if (demands && demands.length > 0 && slug) {
      const demand = demands.find(d => d.slug === `${country}/${slug}`);
      setCurrentDemand(demand);
    }
  }, [demands, country, slug]);

  // Error handling for data processing
  useEffect(() => {
    if (packages && !Array.isArray(packages)) {
      console.warn('Packages data is not an array:', packages);
    }
    
    // Debug: Show all available package states
    if (packages && Array.isArray(packages)) {
      const allStates = packages
        .filter(pkg => pkg?.package?.state)
        .map(pkg => pkg.package.state);
      
      console.log('🌍 All available package states:', [...new Set(allStates)]);
      console.log('🔍 Current search state:', stateParam);
    }
  }, [packages, stateParam]);

  if (loading) return <Loader />;

  // Filter packages for the current state (allow partial match)
  const statePackages = Array.isArray(packages) ? packages.filter(pkg => {
    // Add safety checks for package structure
    if (!pkg || !pkg.package || !pkg.package.state) {
      console.log('❌ Package missing data:', pkg);
      return false;
    }
    
    const packageState = pkg.package.state.toLowerCase().replace(/ /g, '_');
    const searchState = stateParam?.toLowerCase();
    
    console.log(`🔍 Comparing package state: "${packageState}" with search state: "${searchState}"`);
    
    // More flexible matching: check if either contains the other
    const isMatch = packageState.includes(searchState) || searchState.includes(packageState);
    console.log(`🎯 Match result: ${isMatch}`);
    
    return isMatch;
  }) : [];
  
  console.log('🎯 Filtered state packages:', statePackages.length);
  if (statePackages.length > 0) {
    console.log('📦 First matching package:', statePackages[0]);
  }

  // Prepare domestic trips (all packages for this state)
  const domesticTrips = statePackages?.map(pkg => {
    // Add safety checks for package structure
    if (!pkg || !pkg.package) {
      return null;
    }
    
    // Generate random features for demonstration
    const features = [
      'Hotel Pickup',
      'Local Guide',
      'Meals Included',
      'Transport',
      'Sightseeing',
      'Photography'
    ].slice(0, Math.floor(Math.random() * 3) + 2); // Random 2-4 features
    
    // Get accurate price from finalCosting
    const { price, priceNumber } = getPackagePrice(pkg);
    
    return {
      id: pkg._id || `package-${Math.random()}`,
      title: pkg.package?.packageName || 'Unnamed Package',
      duration: pkg.package?.duration || '3 Days / 2 Nights',
      subtitle: pkg.package?.pickupLocation ? `Pickup: ${pkg.package.pickupLocation}` : 'Shillong, Meghalaya',
      image: pkg.package?.packageImages?.[0] || getDestinationImage(stateParam),
      buttonText: 'View Details',
      price: price,
      features: features,
      rating: 4.8,
      groupSize: '2-8 People'
    };
  }).filter(Boolean) || [];
  // console.log('domesticTrips', domesticTrips);

  // Prepare themed sections from selectedPackages
  const selectedPackages = currentDemand?.selectedPackages || [];
  const themes = Array.isArray(selectedPackages) ? [...new Set(selectedPackages.map(pkg => pkg?.theme).filter(Boolean))] : [];
  // console.log('themes', themes);

  // For each theme, get matching state packages
  const themedSections = themes.map(theme => {
    const selectedIds = selectedPackages.filter(pkg => pkg?.theme === theme).map(pkg => pkg?.id).filter(Boolean);
    const themePackages = (statePackages || []).filter(pkg => selectedIds.includes(pkg._id));
    return {
      theme,
      trips: themePackages.map(pkg => {
        // Add safety checks for package structure
        if (!pkg || !pkg.package) {
          return null;
        }
        
        // Generate random features for demonstration
        const features = [
          'Hotel Pickup',
          'Local Guide',
          'Meals Included',
          'Transport',
          'Sightseeing',
          'Photography',
          'Adventure Activities',
          'Cultural Experience'
        ].slice(0, Math.floor(Math.random() * 3) + 2); // Random 2-4 features
        
        // Get accurate price from finalCosting
        const { price, priceNumber } = getPackagePrice(pkg);
        
        return {
          id: pkg._id || `theme-package-${Math.random()}`,
          title: pkg.package?.packageName || 'Unnamed Package',
          duration: pkg.package?.duration || '3 Days / 2 Nights',
          subtitle: pkg.package?.pickupLocation ? `Pickup: ${pkg.package.pickupLocation}` : 'Shillong, Meghalaya',
          image: pkg.package?.packageImages?.[0] || getDestinationImage(stateParam),
          buttonText: 'View Details',
          price: price,
          features: features,
          rating: 4.8,
          groupSize: '2-8 People'
        };
      }).filter(Boolean),
    };
  });
  // Only keep themed sections with trips
  const filteredThemedSections = themedSections.filter(
    section => section.trips && section.trips.length > 0
  );
  // console.log('filteredThemedSections', filteredThemedSections);

  // Get destination description based on state
  const getDestinationDescription = () => {
    if (stateParam) {
      const normalizedDest = stateParam.toLowerCase().replace(/\s+/g, '').replace(/_/g, '');
      const descriptions = {
        'himachal': 'Discover the Scotland of the East with our curated tour packages. Himachal Pradesh offers breathtaking landscapes, snow-capped mountains, and serene valleys that will leave you spellbound. From the bustling markets of Shimla to the peaceful monasteries of Dharamshala, every corner of this beautiful state has something unique to offer.',
        'ladakh': 'Experience the mystical landscapes and Buddhist culture of the Himalayas. Ladakh, often called the "Land of High Passes," is a high-altitude desert that offers stunning views of snow-capped peaks, ancient monasteries, and pristine lakes. The unique culture and breathtaking scenery make it a must-visit destination for adventure seekers and spiritual travelers alike.',
        'thailand': 'Explore the land of smiles with pristine beaches and rich culture. Thailand offers a perfect blend of tropical paradise, ancient temples, and modern cities. From the bustling streets of Bangkok to the serene beaches of Phuket, every experience in Thailand is filled with warmth and wonder.',
        'bali': 'Discover the island of gods with tropical paradise and spiritual temples. Bali is a magical island that combines stunning natural beauty with rich cultural heritage. From the iconic rice terraces to the sacred temples, every moment in Bali is an opportunity to connect with nature and spirituality.',
        'andaman': 'Experience pristine beaches and crystal clear waters of the islands. The Andaman Islands are a tropical paradise with white sandy beaches, turquoise waters, and lush green forests. Perfect for water sports, island hopping, and experiencing the unique culture of the indigenous tribes.',
        'dubai': 'Discover the city of gold with modern marvels and desert adventures. Dubai is a city that seamlessly blends tradition with innovation, offering everything from towering skyscrapers to traditional souks. Experience the magic of the desert, world-class shopping, and architectural wonders.',
        'singapore': 'Experience the perfect blend of culture, nature and urban life. Singapore is a modern city-state that offers a unique combination of urban sophistication and natural beauty. From the iconic Marina Bay Sands to the lush Gardens by the Bay, Singapore is a destination that never fails to impress.',
        'srilanka': 'Explore the pearl of the Indian Ocean with ancient temples and tea gardens. Sri Lanka is a tropical island nation that offers diverse landscapes, rich history, and warm hospitality. From the ancient ruins of Anuradhapura to the beautiful beaches of the south coast, every part of Sri Lanka has a story to tell.',
        'hongkong': 'Discover the vibrant city where East meets West in perfect harmony. Hong Kong is a dynamic metropolis that offers a fascinating blend of Chinese and Western cultures. From the stunning skyline to the traditional markets, Hong Kong is a city that never sleeps and always amazes.'
      };
      return descriptions[normalizedDest] || `Discover amazing ${stateParam.replace(/_/g, ' ')} with our curated tour packages. Experience the unique culture, stunning landscapes, and unforgettable adventures that await you in this beautiful destination.`;
    }
    return 'Discover the Scotland of the East with our curated tour packages. Meghalaya offers breathtaking landscapes, living root bridges, and serene waterfalls that will leave you spellbound. From the bustling markets of Shillong to the peaceful villages of Cherrapunji, every corner of this beautiful state has something unique to offer.';
  };

  return (
    <div className="min-h-screen bg-white pt-0">
      {/* Hero Section */}
      <ListingPageHeroBanner
        key={`${stateParam}-${currentDemand?.title}`}
        title={`${stateParam?.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) || 'Ladakh'} Tour Packages`}
        images={currentDemand?.images?.map(img => img.name) || []}
        destination={stateParam?.replace(/_/g, ' ').toLowerCase() || 'sikkim'}
        searchParams={{
          date: searchDate,
          guests: searchGuests,
          adults: searchAdults,
          children: searchChildren,
          transport: searchTransport
        }}
        packageData={{
          package: {
            pickupLocation: stateParam?.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) || 'Ladakh'
          },
          finalCosting: {
            breakdown: {
              totalCost: domesticTrips?.[0]?.finalCosting?.baseTotal || 19900,
              transportCost: 0
            }
          }
        }}
      />
      
      {/* Debug info */}
      {console.log('🔍 HeroBanner props:', {
        title: currentDemand?.title || 'Meghalaya Tour Packages',
        images: currentDemand?.images?.map(img => img.name) || [],
        destination: stateParam?.replace(/_/g, ' ') || 'himachal',
        stateParam,
        slug
      })}


      
      {/* Destination Header with Search Summary */}
      <div className="max-w-full mx-auto px-4 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {stateParam?.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) || 'Meghalaya'} Tour Packages
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            Discover amazing experiences in {stateParam?.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) || 'Meghalaya'}
          </p>
          
          {/* Search Summary Display */}
          {searchDate && (
            <div className="inline-flex items-center gap-6 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-sm border border-gray-200">
              <span className="flex items-center gap-2 text-gray-700">
                <i className="fas fa-calendar-alt text-blue-500"></i>
                {formatSearchDate(searchDate)}
              </span>
              <span className="flex items-center gap-2 text-gray-700">
                <i className="fas fa-users text-green-500"></i>
                {searchGuests} Travelers
              </span>
              {searchTransport && (
                <span className="flex items-center gap-2 text-gray-700">
                  <i className="fas fa-car text-purple-500"></i>
                  {searchTransport}
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Package Description Section */}
      <section className="py-16 bg-gradient-to-br from-orange-50 via-white to-orange-50">
        <div className="mx-auto max-w-full px-4 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold bg-gradient-to-r from-orange-500 to-yellow-500 bg-clip-text text-transparent tracking-wide mb-4">
              About {stateParam?.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) || 'Meghalaya'}
            </h2>
            <div className="mx-auto h-1 w-16 rounded-full bg-gradient-to-r from-orange-500 to-yellow-500"></div>
          </div>
          
          <div className="max-w-6xl mx-auto">
            <div className={`prose prose-lg max-w-none leading-relaxed text-gray-700 ${!isDescriptionExpanded ? 'line-clamp-3' : ''}`}>
              <p className="text-lg leading-relaxed">
                {getDestinationDescription()}
              </p>
            </div>
            
            <div className="text-center mt-6">
              <button
                onClick={() => setIsDescriptionExpanded(!isDescriptionExpanded)}
                className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 font-semibold text-white transition-all duration-300 hover:bg-orange-600 hover:shadow-lg active:scale-95"
              >
                {isDescriptionExpanded ? 'Read Less' : 'Read More'}
                {!isDescriptionExpanded && (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                )}
                {isDescriptionExpanded && (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Trips - Show State Packages */}
      {domesticTrips && domesticTrips.length > 0 ? (
        <TripSection
          title={`Upcoming ${stateParam?.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) || 'Sikkim'} Trips`}
          backgroundImage={getDestinationImage(stateParam)}
          trips={domesticTrips.slice(0, 6)} // Show first 6 packages
          scroll={domesticScroll}
          cardKey="id"
        />
      ) : (
        <section
          className="relative my-8 bg-cover bg-center pb-12 pt-12"
          style={{
            backgroundImage: `url('${IMAGES.HIGH_QUALITY.MOUNTAIN_1}')`,
          }}
        >
          <div className="absolute inset-0 bg-black/50"></div>
          <div className="relative z-10 text-center">
            <h2 className="font-cursive mb-4 text-5xl font-bold text-white">Upcoming Trips</h2>
            <p className="text-xl text-white/90 mb-6">Book your spot for the next adventure</p>
            <button className="rounded-full bg-orange-500 px-8 py-3 font-semibold text-white transition-all duration-300 hover:bg-orange-600 hover:shadow-lg">
              Check Availability
            </button>
          </div>
        </section>
      )}

      {/* Domestic Trips (State) */}
      {domesticTrips && domesticTrips.length > 0 ? (
        <TripSection
          title={`${
            stateParam?.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) || 'Meghalaya'
          } Tour Packages`}
          backgroundImage={getDestinationImage(stateParam)}
          trips={domesticTrips}
          scroll={domesticScroll}
          cardKey="id"
        />
      ) : (
        <section className="my-8 text-center">
          <div className="mx-auto max-w-2xl">
            <h3 className="mb-4 text-2xl font-semibold text-gray-700">
              No packages available for {stateParam?.replace(/_/g, ' ') || 'this destination'}
            </h3>
            <p className="text-gray-500">
              We're working on adding more packages for this destination. Please check back later!
            </p>
          </div>
        </section>
      )}

      {/* Themed Sections (dynamic, e.g. Honeymoon, Wildlife, etc.) */}
      {filteredThemedSections && filteredThemedSections.length > 0 ? (
        filteredThemedSections.map(({ theme, trips }) => (
          <TripSection
            key={theme}
            title={`${theme.charAt(0).toUpperCase() + theme.slice(1)} Special Tours`}
            backgroundImage={
              theme === 'romantic'
                ? IMAGES.HIGH_QUALITY.ROMANTIC_1
                : getThemeImage(theme)
            }
            trips={trips}
            scroll={{
              containerRef: getThemeRef(theme),
              scrollCards: dir => themedScroll.scrollCards(theme, dir),
              handleMouseDown: e => themedScroll.handleMouseDown(theme, e),
              handleMouseMove: e => themedScroll.handleMouseMove(theme, e),
              handleMouseUp: () => themedScroll.handleMouseUp(theme),
              handleMouseLeave: () => themedScroll.handleMouseLeave(theme),
            }}
            cardKey="id"
          />
        ))
      ) : (
        <section className="my-8 text-center">
          <div className="mx-auto max-w-2xl">
            <h3 className="mb-4 text-2xl font-semibold text-gray-700">
              No themed packages available
            </h3>
            <p className="text-gray-500">
              We're working on adding themed packages for this destination. Please check back later!
            </p>
          </div>
        </section>
      )}

      {/* Testimonials Section */}
      <section className="py-16 bg-gradient-to-r from-orange-50 to-yellow-50">
        <div className="mx-auto max-w-full px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">What Our Travelers Say</h2>
            <p className="text-lg text-gray-600">Real experiences from our happy customers</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Priya Sharma',
                rating: 5,
                comment: 'Amazing experience in Meghalaya! The living root bridges were incredible and our guide was very knowledgeable.',
                location: 'Mumbai'
              },
              {
                name: 'Rahul Kumar',
                rating: 5,
                comment: 'Perfect family vacation! The kids loved the waterfalls and the accommodation was top-notch.',
                location: 'Delhi'
              },
              {
                name: 'Anjali Patel',
                rating: 5,
                comment: 'Beautiful landscapes and warm hospitality. Meghalaya exceeded all our expectations!',
                location: 'Bangalore'
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-lg">
                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-400">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-gray-600 mb-4 italic">"{testimonial.comment}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-gray-800">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      {currentDemand?.faqs && Array.isArray(currentDemand.faqs) && currentDemand.faqs.length > 0 && (
        <section className="mb-6 bg-gray-50 py-12">
          <div className="mx-auto max-w-full px-4 lg:px-8">
            <h2 className="font-cursive mb-8 text-center text-3xl font-bold text-orange-500 md:text-4xl">
              Frequently Asked Questions
            </h2>
            <FAQAccordion faqs={currentDemand.faqs} />
          </div>
        </section>
      )}

      {/* Why Demandstu tours Section */}
      <WhyDemandSetuSection />
      <Footer />
    </div>
  );
};

export default ListingPage;

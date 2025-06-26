import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { useDemand } from '../../contexts/DemandContext';

import Article from '../../components/articles_blogs/Article';
import ListingPageHeroBanner from '../../components/listingpageComponents/ListingPageHeroBanner';
import TravelPerfection from '../../components/TravelPerfection';
import FAQAccordion from '../../components/FAQAccordion';
import TripSection from '../../components/TripSection';
import WhyDemandSetuSection from '../../components/WhyDemandSetuSection';
import Loader from '../../components/Loader';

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
  const { demands, loading, packages } = useDemand();
  const [currentDemand, setCurrentDemand] = useState(null);

  // Drag scroll for domestic section
  const domesticScroll = useDragScroll();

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
        const scrollAmount = direction === 'left' ? -320 : 320;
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
  console.log('stateParam', stateParam);

  // Find the current demand for this state
  useEffect(() => {
    if (demands && demands.length > 0 && slug) {
      const demand = demands.find(d => d.slug === `${country}/${slug}`);
      setCurrentDemand(demand);
    }
  }, [demands, country, slug]);

  // if (loading) {
  //   return (
  //     <div
  //       style={{
  //         display: 'flex',
  //         alignItems: 'center',
  //         justifyContent: 'center',
  //         minHeight: '100vh',
  //       }}
  //     >
  //       <div style={{ fontSize: '1.25rem' }}>Loading...</div>
  //     </div>
  //   );
  // }

  if (loading) return <Loader />;

  // Filter packages for the current state (allow partial match)
  const statePackages = packages?.filter(pkg =>
    pkg.package?.state?.toLowerCase().replace(/ /g, '_').includes(stateParam)
  );
  console.log('statePackages', statePackages);

  // Prepare domestic trips (all packages for this state)
  const domesticTrips = statePackages?.map(pkg => ({
    id: pkg._id,
    title: pkg.package?.packageName,
    duration: pkg.package?.duration,
    subtitle: pkg.package?.pickupLocation ? `Pickup: ${pkg.package.pickupLocation}` : '',
    image: pkg.package?.packageImages?.[0] || '',
    buttonText: 'Request Callback',
  }));
  console.log('domesticTrips', domesticTrips);

  // Prepare themed sections from selectedPackages
  const selectedPackages = currentDemand?.selectedPackages || [];
  const themes = [...new Set(selectedPackages.map(pkg => pkg.theme))];
  console.log('themes', themes);

  // For each theme, get matching state packages
  const themedSections = themes.map(theme => {
    const selectedIds = selectedPackages.filter(pkg => pkg.theme === theme).map(pkg => pkg.id);
    const themePackages = (statePackages || []).filter(pkg => selectedIds.includes(pkg._id));
    return {
      theme,
      trips: themePackages.map(pkg => ({
        id: pkg._id,
        title: pkg.package?.packageName,
        duration: pkg.package?.duration,
        subtitle: pkg.package?.pickupLocation ? `Pickup: ${pkg.package.pickupLocation}` : '',
        image: pkg.package?.packageImages?.[0] || '',
        buttonText: 'Request Callback',
      })),
    };
  });
  // Only keep themed sections with trips
  const filteredThemedSections = themedSections.filter(
    section => section.trips && section.trips.length > 0
  );
  console.log('filteredThemedSections', filteredThemedSections);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <ListingPageHeroBanner title={currentDemand?.title} />

      <TravelPerfection />

      <Article title={currentDemand?.title} mainContent={currentDemand?.mainContent} />

      {/* Upcoming Trips Banner */}
      <section
        className="pt-12 pb-12 relative my-8 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 text-center">
          <h2 className="text-5xl font-bold text-white mb-4 font-cursive">Upcoming Trips</h2>
        </div>
      </section>

      {/* Domestic Trips (State) */}
      <TripSection
        title={`${
          stateParam?.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) || 'Domestic'
        } Trips`}
        backgroundImage="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
        trips={domesticTrips}
        scroll={domesticScroll}
        cardKey="id"
      />

      {/* Themed Sections (dynamic, e.g. Honeymoon, Wildlife, etc.) */}
      {filteredThemedSections.map(({ theme, trips }) => (
        <TripSection
          key={theme}
          title={`${theme.charAt(0).toUpperCase() + theme.slice(1)} Special Tours`}
          backgroundImage={
            theme === 'romantic'
              ? 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80'
              : 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80'
          }
          trips={trips}
          scroll={{
            containerRef: getThemeRef(theme),
            scrollCards: dir => themedScroll.scrollCards(theme, dir),
            handleMouseDown: e => themedScroll.handleMouseDown(theme, e),
            handleMouseMove: e => themedScroll.handleMouseMove(theme, e),
            handleMouseUp: () => themedScroll.handleMouseUp(theme),
            handleMouseLeave: () => themedScroll.handleMouseLeave(theme),
            isDragging: false,
          }}
          cardKey="id"
        />
      ))}

      {/* FAQ Section */}
      {currentDemand?.faqs && currentDemand.faqs.length > 0 && (
        <section className="py-12 bg-gray-50 mb-6">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-orange-500 font-cursive">
              Frequently Asked Questions
            </h2>
            <FAQAccordion faqs={currentDemand.faqs} />
          </div>
        </section>
      )}

      {/* Why Demandstu tours Section */}
      <WhyDemandSetuSection />
    </div>
  );
};

export default ListingPage;

import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDemand } from '../contexts/DemandContext';

const HeroBanner = () => {
  const navigate = useNavigate();
  const { packages, demands } = useDemand();
  const [destination, setDestination] = useState('');
  const [showDestinationDropdown, setShowDestinationDropdown] = useState(false);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [guests, setGuests] = useState({ adults: 1, children: 0 });
  const [rooms, setRooms] = useState([{ adults: 1, children: 0 }]);
  const [showGuestsDropdown, setShowGuestsDropdown] = useState(false);

  const destinationRef = useRef(null);
  const dateRef = useRef(null);
  const guestsRef = useRef(null);

  // Set current date on component mount
  useEffect(() => {
    const today = new Date();

    // Fix timezone issue: Use local date formatting instead of UTC
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    const localDateString = `${year}-${month}-${day}`;

    setStartDate(localDateString);
    setSelectedDate(today);

    console.log('Initial date set:', today);
    console.log('Initial local date string:', localDateString);
  }, []);

  // Extract unique states from packages data (this is where the actual state data comes from)
  const getUniqueStates = () => {
    if (!packages || !Array.isArray(packages)) {
      console.log('No packages data available for states');
      return [];
    }

    console.log('Total packages for state extraction:', packages.length);

    const states = new Set();
    packages.forEach((pkg, index) => {
      if (pkg?.package?.state) {
        states.add(pkg.package.state);
        console.log(`Package ${index}: State = "${pkg.package.state}"`);
      } else {
        console.log(`Package ${index}: No state found`, pkg);
      }
    });

    const uniqueStatesArray = Array.from(states).sort();
    console.log('Unique states found:', uniqueStatesArray);

    return uniqueStatesArray;
  };

  // Debug: Monitor both packages and demands loading
  useEffect(() => {
    console.log('🔍 HeroBanner - Packages changed:', packages?.length || 0);
    console.log('🔍 HeroBanner - Demands changed:', demands?.length || 0);

    if (packages && packages.length > 0) {
      console.log('📦 First package structure:', packages[0]);

      // Get all unique states and their counts
      const stateCounts = {};
      packages.forEach(pkg => {
        if (pkg?.package?.state) {
          const state = pkg.package.state;
          stateCounts[state] = (stateCounts[state] || 0) + 1;
        }
      });

      console.log('🌍 Available states in packages with counts:', stateCounts);
      console.log('🔍 All state names:', Object.keys(stateCounts));
    }

    if (demands && demands.length > 0) {
      console.log('📋 First demand structure:', demands[0]);
      console.log('🌍 Available states in demands:', demands.map(d => d.state).filter(Boolean));
    }
  }, [packages, demands]);



  const uniqueStates = getUniqueStates();

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (destinationRef.current && !destinationRef.current.contains(event.target)) {
        setShowDestinationDropdown(false);
      }
      if (dateRef.current && !dateRef.current.contains(event.target)) {
        setShowDatePicker(false);
      }
      if (guestsRef.current && !guestsRef.current.contains(event.target)) {
        setShowGuestsDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Debug: Monitor rooms state changes
  useEffect(() => {
    console.log('Rooms state changed:', rooms);
  }, [rooms]);

  // Calendar navigation functions
  const goToPreviousMonth = () => {
    setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  // Generate calendar days
  const generateCalendarDays = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());

    const days = [];
    const today = new Date();

    for (let i = 0; i < 42; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);

      const isCurrentMonth = date.getMonth() === month;
      const isToday = date.toDateString() === today.toDateString();
      const isSelected = date.toDateString() === selectedDate.toDateString();
      const isPast = date < today;

      days.push({
        date,
        isCurrentMonth,
        isToday,
        isSelected,
        isPast
      });
    }

    return days;
  };

  // Handle date selection
  const handleDateSelect = (date) => {
    if (date < new Date()) return; // Prevent selecting past dates

    setSelectedDate(date);

    // Fix timezone issue: Use local date formatting instead of UTC
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const localDateString = `${year}-${month}-${day}`;

    setStartDate(localDateString);
    // Remove automatic end date - user selects single date only
    setEndDate(null);

    console.log('Date selected:', date);
    console.log('Local date string:', localDateString);
  };

  // Format date for display
  const formatDateForDisplay = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }).toUpperCase();
  };

  // Handle search
  const handleSearch = () => {
    console.log('🔍 Search initiated with destination:', destination);
    console.log('🔍 Destination type:', typeof destination);
    console.log('🔍 Destination length:', destination?.length);
    console.log('🔍 Destination trimmed:', destination?.trim());

    if (!destination || !destination.trim()) {
      alert('Please select a destination');
      return;
    }

    if (!startDate) {
      alert('Please select travel date');
      return;
    }

    // Get total guest count and validate
    const totalGuests = rooms.reduce((sum, room) => sum + room.adults + room.children, 0);
    if (totalGuests === 0) {
      alert('Please select at least 1 guest');
      return;
    }

    // Get transport recommendation (background logic)
    const transportType = getTransportRecommendation(totalGuests);
    console.log('👥 Total guests:', totalGuests);
    console.log('🚌 Auto-selected transport:', transportType);

    console.log('🔍 Search initiated for:', destination);
    console.log('📦 Available packages:', packages);
    console.log('🌍 Available demands:', demands);

    // First, find packages that match the destination state
    if (packages && Array.isArray(packages)) {
      console.log('🔍 Searching through packages for:', destination);
      console.log('📦 Total packages available:', packages.length);

      // Log all available package states for debugging
      const allStates = packages.map(p => p?.package?.state).filter(Boolean);
      console.log('🌍 All available package states:', allStates);
      console.log('🌍 Unique states:', [...new Set(allStates)]);

      const matchingPackages = packages.filter(pkg => {
        if (!pkg?.package?.state) {
          console.log('⚠️ Package missing state:', pkg);
          return false;
        }

        const searchTerm = destination.toLowerCase().trim();
        const packageState = pkg.package.state.toLowerCase().trim();

        console.log(`🔍 Comparing: "${searchTerm}" with package state "${packageState}"`);

        // More flexible matching - check if search term is contained in package state
        // or if package state contains the search term
        const isMatch = packageState.includes(searchTerm) || searchTerm.includes(packageState);

        // Additional check: if search term is "himachal" and package state is "himachal pradesh"
        const isPartialMatch = packageState.includes(searchTerm) ||
          searchTerm.includes(packageState) ||
          packageState.split(' ').some(word => word.includes(searchTerm)) ||
          searchTerm.split(' ').some(word => packageState.includes(word));

        console.log(`🎯 Match result: ${isMatch} | Partial match: ${isPartialMatch}`);

        return isMatch || isPartialMatch;
      });

      console.log('🎯 Matching packages found:', matchingPackages.length);

      if (matchingPackages.length > 0) {
        // Show all matching packages
        console.log('📦 All matching packages:', matchingPackages.map(p => ({
          id: p._id,
          name: p.package?.packageName,
          state: p.package?.state
        })));

        // Get the state from the first matching package
        const matchedState = matchingPackages[0].package.state;
        console.log('🎯 Matched state:', matchedState);

        // Now find the demand that corresponds to this state to get the slug
        if (demands && Array.isArray(demands)) {
          const matchingDemand = demands.find(demand => {
            if (!demand.state) return false;
            return demand.state.toLowerCase().trim() === matchedState.toLowerCase().trim();
          });

          console.log('🎯 Matching demand found:', matchingDemand);

          if (matchingDemand && matchingDemand.slug) {
            // Prepare search parameters with transport info
            const searchParams = new URLSearchParams({
              date: startDate,
              guests: totalGuests.toString(),
              adults: rooms.reduce((sum, room) => sum + room.adults, 0).toString(),
              children: rooms.reduce((sum, room) => sum + room.children, 0).toString(),
              transport: transportType
            });

            const url = `/${matchingDemand.slug}?${searchParams.toString()}`;
            console.log('🚀 Navigating to listing page with transport info:', url);
            navigate(url);
            return;
          }
        }

        // If no matching demand found, try to construct a slug
        console.log('⚠️ No matching demand found, trying to construct slug');
        console.log('🔍 Matched state for slug construction:', matchedState);

        const country = 'india'; // Default country
        const stateForSlug = matchedState.toLowerCase().replace(/\s+/g, '-');
        const slug = `${stateForSlug}-tour-packages`;

        // Prepare search parameters with transport info
        const searchParams = new URLSearchParams({
          date: startDate,
          guests: totalGuests.toString(),
          adults: rooms.reduce((sum, room) => sum + room.adults, 0).toString(),
          children: rooms.reduce((sum, room) => sum + room.children, 0).toString(),
          transport: transportType
        });

        const fullUrl = `/${country}/${slug}?${searchParams.toString()}`;

        console.log('🔍 Slug construction details:');
        console.log('  - Original state:', matchedState);
        console.log('  - State for slug:', stateForSlug);
        console.log('  - Final slug:', slug);
        console.log('  - Full URL:', fullUrl);

        navigate(fullUrl);
        return;
      } else {
        console.log('❌ No packages found by state for:', destination);
        console.log('🔍 Available states:', [...new Set(packages.map(p => p?.package?.state).filter(Boolean))]);

        // Try alternative search methods
        console.log('🔍 Trying alternative search methods...');

        // Search by package name
        const nameMatches = packages.filter(pkg => {
          if (!pkg?.package?.packageName) return false;
          const searchTerm = destination.toLowerCase().trim();
          const packageName = pkg.package.packageName.toLowerCase();
          return packageName.includes(searchTerm);
        });

        console.log('🔍 Name matches found:', nameMatches.length);

        if (nameMatches.length > 0) {
          console.log('📦 Name matching packages:', nameMatches.map(p => ({
            id: p._id,
            name: p.package?.packageName,
            state: p.package?.state
          })));

          // Use the first match to construct URL
          const matchedPackage = nameMatches[0];
          const stateForSlug = (matchedPackage.package.state || 'himachal').toLowerCase().replace(/\s+/g, '-');
          const slug = `${stateForSlug}-tour-packages`;

          // Prepare search parameters with transport info
          const searchParams = new URLSearchParams({
            date: startDate,
            guests: totalGuests.toString(),
            adults: rooms.reduce((sum, room) => sum + room.adults, 0).toString(),
            children: rooms.reduce((sum, room) => sum + room.children, 0).toString(),
            transport: transportType
          });

          const fullUrl = `/india/${slug}?${searchParams.toString()}`;

          console.log('🚀 Navigating via name match to:', fullUrl);
          navigate(fullUrl);
          return;
        }

        // Search by destination (if it exists)
        const destinationMatches = packages.filter(pkg => {
          if (!pkg?.package?.destination) return false;
          const searchTerm = destination.toLowerCase().trim();
          const packageDestination = pkg.package.destination.toLowerCase();
          return packageDestination.includes(searchTerm);
        });

        console.log('🔍 Destination matches found:', destinationMatches.length);

        if (destinationMatches.length > 0) {
          console.log('📦 Destination matching packages:', destinationMatches.map(p => ({
            id: p._id,
            name: p.package?.packageName,
            destination: p.package?.destination,
            state: p.package?.state
          })));

          // Use the first match to construct URL
          const matchedPackage = destinationMatches[0];
          const stateForSlug = (matchedPackage.package.state || 'himachal').toLowerCase().replace(/\s+/g, '-');
          const slug = `${stateForSlug}-tour-packages`;

          // Prepare search parameters with transport info
          const searchParams = new URLSearchParams({
            date: startDate,
            guests: totalGuests.toString(),
            adults: rooms.reduce((sum, room) => sum + room.adults, 0).toString(),
            children: rooms.reduce((sum, room) => sum + room.children, 0).toString(),
            transport: transportType
          });

          const fullUrl = `/india/${slug}?${searchParams.toString()}`;

          console.log('🚀 Navigating via destination match to:', fullUrl);
          navigate(fullUrl);
          return;
        }
      }
    }

    // If no packages found by any method, show error and prevent navigation
    console.log('❌ No matching packages found for:', destination);
    console.log('🔍 Tried: state match, name match, destination match');
    alert(`No packages found for "${destination}". Please try a different destination.`);
    return;
  };

  const handleGuestChange = (type, operation) => {
    setGuests(prev => ({
      ...prev,
      [type]: operation === 'increase'
        ? prev[type] + 1
        : Math.max(0, prev[type] - 1)
    }));
  };

  const handleRoomGuestChange = (roomIndex, type, operation) => {
    console.log(`Changing ${type} in room ${roomIndex}: ${operation}`);

    setRooms(prev => {
      console.log('Previous rooms state:', prev);

      const newRooms = [...prev];
      const room = { ...newRooms[roomIndex] };

      console.log('Current room before change:', room);

      if (type === 'adults') {
        const newValue = operation === 'increase'
          ? Math.min(4, room[type] + 1)
          : Math.max(1, room[type] - 1);
        room[type] = newValue;
        console.log(`Adults changed from ${prev[roomIndex].adults} to ${newValue}`);
      } else if (type === 'children') {
        const newValue = operation === 'increase'
          ? room[type] + 1
          : Math.max(0, room[type] - 1);
        room[type] = newValue;
        console.log(`Children changed from ${prev[roomIndex].children} to ${newValue}`);
      }

      // Ensure total guests per room doesn't exceed 4
      const totalGuests = room.adults + room.children;
      if (totalGuests > 4) {
        if (type === 'adults') {
          room.adults = Math.max(1, 4 - room.children);
        } else if (type === 'children') {
          room.children = Math.max(0, 4 - room.adults);
        }
        console.log(`Adjusted to stay within 4 guest limit: adults=${room.adults}, children=${room.children}`);
      }

      newRooms[roomIndex] = room;
      console.log('New rooms state:', newRooms);

      return newRooms;
    });
  };

  const [showRoomLimitPopup, setShowRoomLimitPopup] = useState(false);
  const [showCustomQueryForm, setShowCustomQueryForm] = useState(false);
  const [showServiceQueryForm, setShowServiceQueryForm] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  const addRoom = () => {
    if (rooms.length < 2) { // Maximum 2 rooms
      console.log('Adding new room. Current rooms:', rooms);
      setRooms(prev => {
        const newRooms = [...prev, { adults: 1, children: 0 }];
        console.log('New rooms after adding:', newRooms);
        return newRooms;
      });
    } else {
      // Show popup for more than 2 rooms
      setShowRoomLimitPopup(true);
    }
  };

  const removeRoom = (roomIndex) => {
    if (rooms.length > 1) {
      console.log(`Removing room ${roomIndex}. Current rooms:`, rooms);
      setRooms(prev => {
        const newRooms = prev.filter((_, index) => index !== roomIndex);
        console.log('New rooms after removing:', newRooms);
        return newRooms;
      });
    } else {
      console.log('Cannot remove last room');
    }
  };

  const getGuestsText = () => {
    const total = rooms.reduce((sum, room) => sum + room.adults + room.children, 0);
    if (total === 1) return '1 Guest';
    return `${total} Guests`;
  };

  // Get transport recommendation based on guest count (background logic)
  const getTransportRecommendation = (guestCount) => {
    if (guestCount <= 4) return 'Sedan';
    if (guestCount <= 8) return 'SUV';
    if (guestCount <= 12) return 'Tempo Traveller';
    if (guestCount <= 18) return 'Mini Bus';
    if (guestCount <= 25) return 'Bus';
    return 'Multiple Vehicles';
  };

  // Handle tab clicks for different services
  const handleTabClick = (serviceName) => {
    setSelectedService(serviceName);

    // Show inquiry forms for services without data
    if (['Flights', 'Trains', 'Buses', 'Homestays & Villas', 'Tours & Attractions'].includes(serviceName)) {
      setShowServiceQueryForm(true);
    } else {
      // For services with available data, handle appropriately
      switch (serviceName) {
        case 'Hotels':
          // Show hotel search or redirect to hotel page
          console.log('Hotels tab clicked - showing hotel data');
          // For now, show a message about hotel availability
          alert('Hotels data is available! We have comprehensive hotel information for all destinations. Use the search form below to find hotels for your preferred location.');
          break;

        case 'Homestays & Villas':
          // No data available - show inquiry form
          console.log('Homestays & Villas tab clicked - no data available');
          setShowServiceQueryForm(true);
          break;

        case 'Holiday Packages':
          // This is the main functionality - use existing search
          console.log('Holiday Packages tab clicked - using existing search functionality');
          // The existing search form will handle this - no action needed
          break;

        case 'Cabs':
          // Show cab data or redirect to cab services
          console.log('Cabs tab clicked - showing cab data');
          // For now, show a message about cab availability
          alert('Cabs data is available! We have comprehensive cab and transfer services for all destinations. Use the search form below to find cab services for your preferred location.');
          break;

        case 'Tours & Attractions':
          // No data available - show inquiry form
          console.log('Tours & Attractions tab clicked - no data available');
          setShowServiceQueryForm(true);
          break;

        default:
          console.log(`${serviceName} tab clicked - no specific handler`);
      }
    }
  };

  return (
    <section className="hero-section">
      <div className="hero-background">
        <div className="overlay"></div>
        <img
          src="/mountain.webp"
          alt="Stunning Travel Destination"
          className="hero-image"
        />
      </div>

      <div className="hero-content">
        <div className="search-box" style={{
          maxWidth: '1000px',
          width: '85%',
          padding: '2rem',
          borderRadius: '20px'
        }}>
          {/* Category Tabs - Inside the search box */}
          <div className="category-tabs">
            <div className="tab" onClick={() => handleTabClick('Hotels')}>
              <i className="fas fa-building"></i>
              <span>Hotels</span>
            </div>
            <div className="tab" onClick={() => handleTabClick('Holiday Packages')}>
              <i className="fas fa-umbrella-beach"></i>
              <span>Holiday Packages</span>
            </div>
            <div className="tab" onClick={() => handleTabClick('Homestays & Villas')}>
              <i className="fas fa-home"></i>
              <span>Homestays & Villas</span>
            </div>
            <div className="tab" onClick={() => handleTabClick('Cabs')}>
              <i className="fas fa-car"></i>
              <span>Cabs</span>
            </div>
            <div className="tab" onClick={() => handleTabClick('Tours & Attractions')}>
              <i className="fas fa-hot-air-balloon"></i>
              <span>Tours & Attractions</span>
            </div>
            <div className="tab" onClick={() => handleTabClick('Trains')}>
              <i className="fas fa-train"></i>
              <span>Trains</span>
            </div>
            <div className="tab" onClick={() => handleTabClick('Buses')}>
              <i className="fas fa-bus"></i>
              <span>Buses</span>
            </div>
            <div className="tab" onClick={() => handleTabClick('Flights')}>
              <i className="fas fa-plane"></i>
              <span>Flights</span>
            </div>
          </div>
          <div className="search-container" style={{
            borderRadius: '40px',
            padding: '0.4rem'
          }}>
            {/* Destination Input */}
            <div className="search-input destination-input" ref={destinationRef} style={{
              gap: '0.6rem',
              padding: '0.6rem 0.8rem'
            }}>
              <i className="fas fa-map-marker-alt" style={{ fontSize: '0.9rem' }}></i>
              <div className="input-content">
                <label style={{ fontSize: '0.6rem', letterSpacing: '0.4px' }}>SELECT TRAVEL DESTINATION</label>
                <input
                  type="text"
                  placeholder="Search Destination"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  onFocus={() => setShowDestinationDropdown(true)}
                  style={{ fontSize: '0.9rem' }}
                />
              </div>

              {showDestinationDropdown && (
                <div className="destination-dropdown" style={{ position: 'absolute', zIndex: 9999, top: '100%', left: 0, right: 0 }}>
                  <div className="dropdown-header">
                    <h4>Available Destinations</h4>
                  </div>
                  <div className="destination-options">
                    {uniqueStates.length > 0 ? (
                      uniqueStates.map((state, index) => (
                        <div
                          key={index}
                          className="destination-option"
                          onClick={() => {
                            setDestination(state);
                            setShowDestinationDropdown(false);
                          }}
                        >
                          <i className="fas fa-map-marker-alt"></i>
                          <span>{state}</span>
                        </div>
                      ))
                    ) : (
                      <div className="destination-option">
                        <i className="fas fa-spinner fa-spin"></i>
                        <span>Loading destinations...</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="search-divider"></div>

            {/* Date Input */}
            <div className="search-input date-input" ref={dateRef} style={{
              gap: '0.6rem',
              padding: '0.6rem 0.8rem'
            }}>
              <i className="far fa-calendar-alt" style={{ fontSize: '0.9rem' }}></i>
              <div className="input-content">
                <label style={{ fontSize: '0.6rem', letterSpacing: '0.4px' }}>SELECT TRAVEL DATE</label>
                <div
                  className="date-display"
                  onClick={() => setShowDatePicker(!showDatePicker)}
                  style={{ fontSize: '0.9rem', padding: '0.2rem 0' }}
                >
                  {startDate ? formatDateForDisplay(startDate) : 'Select Date'}
                </div>
              </div>

              {showDatePicker && (
                <div className="calendar-dropdown">
                  <div className="calendar-header">
                    <button onClick={goToPreviousMonth} className="calendar-nav-btn">
                      <i className="fas fa-chevron-left"></i>
                    </button>
                    <h4>{currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</h4>
                    <button onClick={goToNextMonth} className="calendar-nav-btn">
                      <i className="fas fa-chevron-right"></i>
                    </button>
                  </div>

                  <div className="calendar-weekdays">
                    {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
                      <div key={day} className="weekday">{day}</div>
                    ))}
                  </div>

                  <div className="calendar-days">
                    {generateCalendarDays().map((day, index) => (
                      <div
                        key={index}
                        className={`calendar-day ${day.isCurrentMonth ? 'current-month' : 'other-month'} ${day.isToday ? 'today' : ''} ${day.isSelected ? 'selected' : ''} ${day.isPast ? 'past' : ''}`}
                        onClick={() => handleDateSelect(day.date)}
                      >
                        {day.date.getDate()}
                      </div>
                    ))}
                  </div>

                  <div className="calendar-footer">
                    <div className="selected-date-info">
                      <span>Selected: {formatDateForDisplay(startDate)}</span>
                    </div>
                    <button
                      className="apply-dates"
                      onClick={() => setShowDatePicker(false)}
                    >
                      Apply Date
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="search-divider"></div>

            {/* Guests Input */}
            <div className="search-input guests-input" ref={guestsRef} style={{
              gap: '0.6rem',
              padding: '0.6rem 0.8rem'
            }}>
              <i className="fas fa-user-friends" style={{ fontSize: '0.9rem' }}></i>
              <div className="input-content">
                <label style={{ fontSize: '0.6rem', letterSpacing: '0.4px' }}>SELECT TRAVELLERS</label>
                <div
                  className="guests-display"
                  onClick={() => setShowGuestsDropdown(!showGuestsDropdown)}
                  style={{ fontSize: '0.9rem', padding: '0.2rem 0' }}
                >
                  <span>
                    {(() => {
                      const totalAdults = rooms.reduce((sum, room) => sum + room.adults, 0);
                      const totalChildren = rooms.reduce((sum, room) => sum + room.children, 0);
                      return `${totalAdults} Adults ${totalChildren} Children`;
                    })()}
                  </span>
                  <i className={`fas fa-chevron-down ${showGuestsDropdown ? 'rotate' : ''}`}></i>
                </div>
              </div>

              {showGuestsDropdown && (
                <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[320px] bg-white shadow-lg rounded-lg p-4 border border-gray-200 z-50">
                  {/* Header */}
                  <div className="mb-3">
                    <p className="text-xs font-medium text-gray-600">
                      Maximum <span className="font-bold text-orange-500">4 guests</span> per room
                    </p>
                  </div>

                  {/* Rooms */}
                  {rooms.map((room, roomIndex) => (
                    <div key={roomIndex} className="border rounded-md p-3 mb-3">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-xs font-semibold text-gray-800">ROOM {roomIndex + 1}</h4>
                        {rooms.length > 1 && (
                          <button
                            onClick={() => removeRoom(roomIndex)}
                            className="text-red-500 hover:text-red-700 text-xs font-medium"
                          >
                            Remove
                          </button>
                        )}
                      </div>

                      {/* Adults */}
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-gray-600">Adults</span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              handleRoomGuestChange(roomIndex, 'adults', 'decrease');
                            }}
                            className="w-6 h-6 rounded-full border flex items-center justify-center text-gray-600 hover:bg-gray-100 text-sm"
                          >
                            -
                          </button>
                          <span className="text-sm font-medium text-black w-8 text-center">{room.adults}</span>
                          <button
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              handleRoomGuestChange(roomIndex, 'adults', 'increase');
                            }}
                            className="w-6 h-6 rounded-full border flex items-center justify-center text-gray-600 hover:bg-gray-100 text-sm"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      {/* Children */}
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-600">Children</span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              handleRoomGuestChange(roomIndex, 'children', 'decrease');
                            }}
                            className="w-6 h-6 rounded-full border flex items-center justify-center text-gray-600 hover:bg-gray-100 text-sm"
                          >
                            -
                          </button>
                          <span className="text-sm font-medium text-black w-8 text-center">{room.children}</span>
                          <button
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              handleRoomGuestChange(roomIndex, 'children', 'increase');
                            }}
                            className="w-6 h-6 rounded-full border flex items-center justify-center text-gray-600 hover:bg-gray-100 text-sm"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-2">
                    {rooms.length < 2 && (
                      <button
                        onClick={addRoom}
                        className="text-orange-500 font-medium hover:underline text-xs"
                      >
                        + Add Another Room
                      </button>
                    )}
                    {rooms.length === 2 && (
                      <button
                        onClick={addRoom}
                        className="text-orange-500 font-medium hover:underline text-xs"
                      >
                        + Need More Rooms?
                      </button>
                    )}
                    <button
                      className="bg-orange-500 text-white px-4 py-1.5 rounded-md shadow-sm hover:bg-orange-600 transition text-sm"
                      onClick={() => setShowGuestsDropdown(false)}
                    >
                      Apply
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button className="search-button" onClick={handleSearch} style={{
              padding: '0.6rem 1.2rem',
              borderRadius: '20px',
              fontSize: '0.85rem',
              gap: '0.4rem'
            }}>
              <span>Explore Packages</span>
              <i className="fas fa-arrow-right" style={{ fontSize: '0.75rem' }}></i>
            </button>
          </div>
        </div>


      </div>

      {/* Room Limit Popup */}
      {showRoomLimitPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 max-w-md mx-4 shadow-2xl transform transition-all">
            {/* Header */}
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                Need More Rooms?
              </h3>
              <div className="w-16 h-1 bg-gradient-to-r from-orange-400 to-orange-600 mx-auto rounded-full"></div>
            </div>

            {/* Content */}
            <div className="text-center mb-8">
              <p className="text-gray-600 text-lg leading-relaxed">
                For groups larger than 8 guests, we offer custom tour packages with dedicated travel planning.
              </p>
              <p className="text-gray-500 text-sm mt-3">
                Our travel experts will create a personalized itinerary just for your group.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                onClick={() => setShowRoomLimitPopup(false)}
                className="flex-1 py-3 px-6 border-2 border-gray-300 text-gray-700 rounded-xl font-medium hover:border-gray-400 transition-colors"
              >
                Continue with 2 Rooms
              </button>
              <button
                onClick={() => {
                  setShowRoomLimitPopup(false);
                  setShowCustomQueryForm(true);
                }}
                className="flex-1 py-3 px-6 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl font-medium hover:from-orange-600 hover:to-orange-700 transition-all shadow-lg"
              >
                Get Custom Quote
              </button>
            </div>

            {/* Close Button */}
            <button
              onClick={() => setShowRoomLimitPopup(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <i className="fas fa-times text-xl"></i>
            </button>
          </div>
        </div>
      )}

      {/* Custom Query Form - Full Screen Overlay */}
      {showCustomQueryForm && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
          {/* Background Overlay - Click to close */}
          <div
            className="absolute inset-0 bg-black bg-opacity-40"
            onClick={() => setShowCustomQueryForm(false)}
          ></div>

          {/* Form Container */}
          <div className="relative bg-white rounded-2xl p-6 max-w-md w-full mx-4 shadow-2xl transform transition-all">
            {/* Header */}
            <div className="text-center mb-6">
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Custom Tour Request
              </h3>
              <div className="w-12 h-0.5 bg-gradient-to-r from-orange-400 to-orange-600 mx-auto rounded-full"></div>
            </div>

            {/* Form */}
            <form className="space-y-4">
              {/* Name & Email Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none transition-colors text-black"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none transition-colors text-black"
                    required
                  />
                </div>
              </div>

              {/* Contact & Travel Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    placeholder="Enter phone number"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none transition-colors text-black"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Travel From <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your departure city"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none transition-colors text-black"
                    required
                  />
                </div>
              </div>

              {/* Group Details Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Total Guests <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    min="9"
                    placeholder="9+ guests"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none transition-colors text-black"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Preferred Destination <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., Kashmir, Himachal, Goa"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none transition-colors text-black"
                    required
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Special Requirements <span className="text-gray-500">(Optional)</span>
                </label>
                <textarea
                  rows="2"
                  placeholder="Tell us about your preferences, special needs, or any specific requirements..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none transition-colors resize-none text-black"
                ></textarea>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCustomQueryForm(false)}
                  className="flex-1 py-2.5 px-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:border-gray-400 transition-colors text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 px-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg font-medium hover:from-orange-600 hover:to-orange-700 transition-all shadow-lg text-sm"
                >
                  Submit Request
                </button>
              </div>
            </form>

            {/* Close Button */}
            <button
              onClick={() => setShowCustomQueryForm(false)}
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <i className="fas fa-times text-2xl"></i>
            </button>
          </div>
        </div>
      )}

      {/* Service Query Form - Full Screen Overlay */}
      {showServiceQueryForm && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-[9999] pt-24" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 9999 }}>
          {/* Background Overlay - Click to close */}
          <div
            className="absolute inset-0 bg-black bg-opacity-40"
            onClick={() => setShowServiceQueryForm(false)}
          ></div>

          {/* Form Container */}
          <div className="relative bg-white rounded-2xl p-6 max-w-md w-full mx-4 shadow-2xl transform transition-all mt-12" style={{ position: 'relative', zIndex: 10000 }}>
            {/* Header */}
            <div className="text-center mb-6">
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {selectedService} Service Inquiry
              </h3>
              <div className="w-12 h-0.5 bg-gradient-to-r from-orange-400 to-orange-600 mx-auto rounded-full"></div>
              <p className="text-gray-600 mt-2 text-sm">
                Contact our team for {selectedService.toLowerCase()} services
              </p>
            </div>

            {/* Form */}
            <form className="space-y-4" onSubmit={(e) => {
              e.preventDefault();
              // Show success message and close form
              let successMessage = `Thank you! We'll contact you soon about ${selectedService} services.`;

              // Customize message based on service type
              if (['Homestays & Villas'].includes(selectedService)) {
                successMessage = `Thank you! We'll contact you soon about ${selectedService}. We're working on expanding our homestay and villa offerings.`;
              } else if (['Tours & Attractions'].includes(selectedService)) {
                successMessage = `Thank you! We'll contact you soon about ${selectedService}. We're working on expanding our tour and attraction services.`;
              } else if (['Flights', 'Trains', 'Buses'].includes(selectedService)) {
                successMessage = `Thank you! We'll contact you soon about ${selectedService} services.`;
              }

              alert(successMessage);
              setShowServiceQueryForm(false);
            }}>
              {/* Name & Email Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none transition-colors text-black"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none transition-colors text-black"
                    required
                  />
                </div>
              </div>

              {/* Phone & Service Type Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    placeholder="Enter phone number"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none transition-colors text-black"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Service Type <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={selectedService}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-700 cursor-not-allowed"
                    readOnly
                  />
                </div>
              </div>

              {/* Travel Details Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Travel Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none transition-colors text-black"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Number of People <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    min="1"
                    placeholder="e.g., 2"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none transition-colors text-black"
                    required
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Specific Requirements <span className="text-gray-500">(Optional)</span>
                </label>
                <textarea
                  rows="3"
                  placeholder="Tell us about your specific needs, preferences, or any special requirements..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none transition-colors resize-none text-black"
                ></textarea>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowServiceQueryForm(false)}
                  className="flex-1 py-2.5 px-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:border-gray-400 transition-colors text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 px-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg font-medium hover:from-orange-600 hover:to-orange-700 transition-all shadow-lg text-sm"
                >
                  Submit Inquiry
                </button>
              </div>
            </form>

            {/* Close Button */}
            <button
              onClick={() => setShowServiceQueryForm(false)}
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <i className="fas fa-times text-2xl"></i>
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default HeroBanner;

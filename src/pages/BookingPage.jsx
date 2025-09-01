import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const BookingPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [bookingData, setBookingData] = useState(null);
  const [travelerDetails, setTravelerDetails] = useState([]);
  const [currentTraveler, setCurrentTraveler] = useState(0);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [bookingTimer, setBookingTimer] = useState(600); // 10 minutes in seconds

  // Get booking data from navigation state
  useEffect(() => {
    if (location.state?.bookingData) {
      setBookingData(location.state.bookingData);
      // Initialize traveler details based on guest count
      const { adults = 1, children = 0 } = location.state.bookingData.guests || {};
      const totalTravelers = adults + children;
      const initialTravelers = Array(totalTravelers).fill(null).map((_, index) => ({
        id: index + 1,
        firstName: '',
        lastName: '',
        dateOfBirth: { day: '', month: '', year: '' },
        gender: '',
        type: index < adults ? 'adult' : 'child'
      }));
      setTravelerDetails(initialTravelers);
    } else {
      // Redirect back if no booking data
      navigate('/');
    }
  }, [location.state, navigate]);

  // Countdown timer
  useEffect(() => {
    if (bookingTimer > 0) {
      const timer = setInterval(() => {
        setBookingTimer(prev => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [bookingTimer]);

  // Format timer display
  const formatTimer = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Handle traveler input changes
  const handleTravelerChange = (index, field, value) => {
    const updatedTravelers = [...travelerDetails];
    if (field === 'dateOfBirth') {
      updatedTravelers[index].dateOfBirth = { ...updatedTravelers[index].dateOfBirth, ...value };
    } else {
      updatedTravelers[index][field] = value;
    }
    setTravelerDetails(updatedTravelers);
  };

  // Calculate accurate pricing using the same logic as ProductBookNow
  const calculatePricing = () => {
    if (!bookingData) return {};

    const { packageData, guests = { adults: 1, children: 0 }, startDate, rooms = 1, selectedCab, selectedHotels, selectedRooms, selectedMealPlans } = bookingData;
    const { adults = 1, children = 0 } = guests;
    const totalTravelers = adults + children;

    // Get transport cost
    const transportCost = Number(packageData?.finalCosting?.breakdown?.transportCost) || 0;
    
    // Helper to get cab price based on selected date
    function getCabPrice(cab, date) {
      if (!cab || !cab.prices) return 0;
      if (!date) return Number(cab.prices.onSeasonPrice) || 0;
      const onSeason = cab.seasonDates?.onSeason || [];
      const offSeason = cab.seasonDates?.offSeason || [];
      if (onSeason.includes(date)) return Number(cab.prices.onSeasonPrice) || 0;
      if (offSeason.includes(date)) return Number(cab.prices.offSeasonPrice) || 0;
      return Number(cab.prices.onSeasonPrice) || 0;
    }

    // Calculate hotel cost for all cities
    let hotelTotal = 0;
    const places = packageData?.package?.packagePlaces || [];
    places.forEach(place => {
      const city = place.placeCover;
      const nights = place.nights ? Number(place.nights) : 1;
      const normalizedCity = city.toLowerCase().trim();
      const hotel = selectedHotels?.[normalizedCity];
      const hotelId = hotel?._id;
      const room = hotelId && selectedRooms?.[normalizedCity]?.[hotelId];
      const mealPlan = hotelId && selectedMealPlans?.[normalizedCity]?.[hotelId];
      const date = startDate || new Date().toISOString().split('T')[0];
      
      if (hotel && room && mealPlan) {
        // Robust rate lookup for hotel, room, meal plan, and date
        const b2c = hotel.inventory?.b2c || {};
        let roomKey = Object.keys(b2c).find(
          key => key.trim().toLowerCase() === room.roomName.trim().toLowerCase()
        );
        const roomInventory = roomKey ? b2c[roomKey] : undefined;
        if (!roomInventory) {
          hotelTotal += (Number(room.baseRate) || 0) * nights;
          return;
        }
        
        let mealPlanKey = Object.keys(roomInventory.rates || {}).find(
          key => key.trim().toLowerCase() === mealPlan.trim().toLowerCase()
        );
        const rates = mealPlanKey ? roomInventory.rates[mealPlanKey] : undefined;
        if (!rates) {
          hotelTotal += (Number(room.baseRate) || 0) * nights;
          return;
        }
        
        const dateStr = date || new Date().toISOString().split('T')[0];
        const rateArr = rates['1'] || rates[1] || [];
        const rateObj = rateArr.find(r => r.date && r.date.startsWith(dateStr));
        if (rateObj && rateObj.value != null) {
          hotelTotal += Number(rateObj.value) * nights;
        } else {
          hotelTotal += (Number(room.baseRate) || 0) * nights;
        }
      }
    });

    // Calculate cab cost
    const cabCost = selectedCab ? getCabPrice(selectedCab, startDate) : transportCost;
    
    // Calculate total base cost per person
    const baseCostPerPerson = hotelTotal + cabCost;
    const totalBaseCost = baseCostPerPerson * totalTravelers;

    // Apply discount (using the same logic as ProductBookNow)
    const strikedPrice = Math.round(totalBaseCost * 1.3);
    const discountAmount = strikedPrice - totalBaseCost;
    const discountPercentage = Math.round((1 - totalBaseCost / strikedPrice) * 100);

    // Apply GST (5% on base cost)
    const gstAmount = totalBaseCost * 0.05;

    // Final total
    const grandTotal = totalBaseCost + gstAmount;

    return {
      totalBaseCost,
      discountAmount,
      discountPercentage,
      strikedPrice,
      discountedPrice: totalBaseCost,
      gstAmount,
      grandTotal,
      pricePerPerson: Math.round(grandTotal / totalTravelers),
      hotelTotal,
      cabCost
    };
  };

  const pricing = calculatePricing();

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate required fields
    const isValid = travelerDetails.every(traveler => 
      traveler.firstName && traveler.lastName && traveler.gender
    );

    if (!isValid) {
      alert('Please fill in all required traveler details');
      return;
    }

    if (!acceptedTerms) {
      alert('Please accept the terms and conditions');
      return;
    }

    // Proceed to payment (integrate with payment gateway here)
    console.log('Booking submitted:', { bookingData, travelerDetails, pricing });
    alert('Redirecting to payment gateway...');
  };

  if (!bookingData) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-gray-900">Gtrip</h1>
              <div className="hidden md:flex space-x-6">
                <a href="#" className="text-gray-600 hover:text-gray-900">Destinations</a>
                <a href="#" className="text-gray-600 hover:text-gray-900">Themes</a>
                <a href="#" className="text-gray-600 hover:text-gray-900">24*7 Support</a>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button className="text-gray-600 hover:text-gray-900">Signin / Signup</button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column - Tour & Traveler Details */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Tour Details */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
                             <h2 className="text-2xl font-bold text-gray-900 mb-4">
                 {bookingData.packageData?.package?.packageName || 'Tour Package'}
               </h2>
              
              {/* Itinerary Summary */}
              <div className="flex items-center justify-between mb-4">
                <div className="text-gray-600">
                  {bookingData.packageData.package.itinerary?.map((item, index) => (
                    <span key={index}>
                      {item.nights}N {item.location}
                      {index < bookingData.packageData.package.itinerary.length - 1 ? ' | ' : ''}
                    </span>
                  )) || '10N/11D Package'}
                </div>
                <button className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-sm font-medium">
                  Customisable
                </button>
              </div>

              {/* Tour Dates & Duration */}
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600">Start Date</p>
                    <p className="font-semibold">{new Date(bookingData.startDate).toLocaleDateString('en-US', { 
                      weekday: 'short', 
                      month: 'short', 
                      day: 'numeric', 
                      year: 'numeric' 
                    })}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-orange-500 font-bold text-lg">
                      {bookingData.packageData.package.duration || '10N/11D'}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-600">End Date</p>
                    <p className="font-semibold">
                      {new Date(bookingData.startDate).toLocaleDateString('en-US', { 
                        weekday: 'short', 
                        month: 'short', 
                        day: 'numeric', 
                        year: 'numeric' 
                      })}
                    </p>
                  </div>
                </div>
                <p className="text-gray-600 text-center mt-2">
                  From {bookingData.packageData?.package?.startLocation || 'Manali'} | {bookingData.rooms || 1} Room | {(bookingData.guests?.adults || 1) + (bookingData.guests?.children || 0)} Adults
                </p>
              </div>
            </div>

            {/* Traveler Details */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                1. Traveller Details
              </h3>
              
                             <div className="mb-4">
                 <p className="text-gray-600">
                   ({(bookingData.guests?.adults || 1) + (bookingData.guests?.children || 0)} Travellers - {bookingData.rooms || 1} Room | {bookingData.guests?.adults || 1} Adults)
                 </p>
                <p className="text-orange-600 text-sm mt-1">Signin to view your Saved Traveller Details</p>
              </div>

              {/* Traveler Tabs */}
              <div className="flex space-x-1 mb-6">
                {travelerDetails.map((traveler, index) => (
                  <button
                    key={traveler.id}
                    onClick={() => setCurrentTraveler(index)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      currentTraveler === index
                        ? 'bg-orange-500 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {traveler.type === 'adult' ? 'Adult' : 'Child'} {traveler.id}
                  </button>
                ))}
              </div>

              {/* Current Traveler Form */}
              {travelerDetails[currentTraveler] && (
                <form className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        * First Name
                      </label>
                      <input
                        type="text"
                        value={travelerDetails[currentTraveler].firstName}
                        onChange={(e) => handleTravelerChange(currentTraveler, 'firstName', e.target.value)}
                        placeholder="Enter a First Name"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        * Last Name
                      </label>
                      <input
                        type="text"
                        value={travelerDetails[currentTraveler].lastName}
                        onChange={(e) => handleTravelerChange(currentTraveler, 'lastName', e.target.value)}
                        placeholder="Enter a Last Name"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Date of Birth
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      <select
                        value={travelerDetails[currentTraveler].dateOfBirth.day}
                        onChange={(e) => handleTravelerChange(currentTraveler, 'dateOfBirth', { day: e.target.value })}
                        className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                      >
                        <option value="">DD</option>
                        {Array.from({ length: 31 }, (_, i) => i + 1).map(day => (
                          <option key={day} value={day}>{day}</option>
                        ))}
                      </select>
                      <select
                        value={travelerDetails[currentTraveler].dateOfBirth.month}
                        onChange={(e) => handleTravelerChange(currentTraveler, 'dateOfBirth', { month: e.target.value })}
                        className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                      >
                        <option value="">MM</option>
                        {Array.from({ length: 12 }, (_, i) => i + 1).map(month => (
                          <option key={month} value={month}>{month}</option>
                        ))}
                      </select>
                      <select
                        value={travelerDetails[currentTraveler].dateOfBirth.year}
                        onChange={(e) => handleTravelerChange(currentTraveler, 'dateOfBirth', { year: e.target.value })}
                        className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                      >
                        <option value="">YYYY</option>
                        {Array.from({ length: 50 }, (_, i) => new Date().getFullYear() - i).map(year => (
                          <option key={year} value={year}>{year}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      * Gender
                    </label>
                    <select
                      value={travelerDetails[currentTraveler].gender}
                      onChange={(e) => handleTravelerChange(currentTraveler, 'gender', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                      required
                    >
                      <option value="">Please select a gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </form>
              )}

              <p className="text-gray-600 text-sm mt-4">
                Note: One Traveller info is compulsory for booking.
              </p>
            </div>
          </div>

          {/* Right Column - Price Summary & Payment */}
          <div className="space-y-6">
            
            {/* Price Summary */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  GRAND TOTAL - {(bookingData.guests?.adults || 1) + (bookingData.guests?.children || 0)} ADULTS
                </h3>
                <span className="bg-green-100 text-green-600 px-2 py-1 rounded-full text-xs font-medium">
                  {pricing.discountPercentage}% OFF
                </span>
              </div>

              <div className="text-center mb-6">
                <div className="text-sm text-gray-500 line-through mb-1">
                  ₹{pricing.strikedPrice?.toLocaleString('en-IN')}
                </div>
                <div className="text-3xl font-bold text-gray-900">
                  ₹{pricing.grandTotal?.toLocaleString('en-IN')}
                </div>
                <p className="text-gray-600 text-sm">(Inclusive of GST)</p>
                <p className="text-gray-700 font-medium">Pay Full Amount Now</p>
              </div>

              {/* Fare Breakup */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Hotel Cost</span>
                  <span className="font-medium">₹{pricing.hotelTotal?.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Transport Cost</span>
                  <span className="font-medium">₹{pricing.cabCost?.toLocaleString('en-IN')}</span>
                </div>
                
                <div className="border-t pt-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Total Basic Cost</span>
                    <span className="font-medium">₹{pricing.totalBaseCost?.toLocaleString('en-IN')}</span>
                  </div>
                                  <div className="text-sm text-gray-500 text-center">
                  ₹{Math.round(pricing.totalBaseCost / ((bookingData.guests?.adults || 1) + (bookingData.guests?.children || 0)))} × {(bookingData.guests?.adults || 1) + (bookingData.guests?.children || 0)} Travellers
                </div>
                </div>

                <div className="border-t pt-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Discount</span>
                    <span className="text-green-600 font-medium">- ₹{pricing.discountAmount?.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="text-sm text-gray-500 text-center">
                    {pricing.discountPercentage}% OFF
                  </div>
                </div>

                <div className="border-t pt-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Fees & Taxes</span>
                    <span className="text-red-600 font-medium">+ ₹{pricing.gstAmount?.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="text-sm text-gray-500 text-center">
                    GST 5%
                  </div>
                </div>
              </div>

              {/* Terms & Conditions */}
              <div className="mb-6">
                <label className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                    className="mt-1 h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                  />
                  <span className="text-sm text-gray-600">
                    I confirm that I have read and I accept{' '}
                    <a href="#" className="text-orange-600 hover:underline">Cancellation Policy</a>,{' '}
                    <a href="#" className="text-orange-600 hover:underline">Terms and Conditions</a> and{' '}
                    <a href="#" className="text-orange-600 hover:underline">Privacy Policy</a> of Gtrip.
                  </span>
                </label>
              </div>

              {/* Proceed to Payment Button */}
              <button
                onClick={handleSubmit}
                disabled={!acceptedTerms}
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
              >
                PROCEED TO PAYMENT
              </button>
            </div>

            {/* Booking Timer */}
            <div className="bg-white rounded-lg shadow-sm border p-4">
              <h4 className="text-sm font-medium text-gray-900 mb-2">Complete Booking in</h4>
              <div className="bg-pink-100 text-pink-600 px-3 py-2 rounded-lg text-center">
                <span className="text-lg font-bold">{formatTimer(bookingTimer)}</span>
              </div>
              <p className="text-gray-600 text-xs text-center mt-2">
                The package price will refresh after that
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;

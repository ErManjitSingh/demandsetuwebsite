import React, { useState } from 'react';
import { Building, Star, MapPin, Calendar, CheckCircle, Edit3, Users, Wifi, Car } from 'lucide-react';
import { IMAGES } from '../../constants/images';

const HotelSelection = ({ 
  packageData, 
  selectedHotel, 
  setSelectedHotel, 
  selectedRoom, 
  setSelectedRoom, 
  selectedMealPlan, 
  setSelectedMealPlan 
}) => {
  const [showHotelModal, setShowHotelModal] = useState(false);
  const [showRoomModal, setShowRoomModal] = useState(false);

  const getHotelData = () => {
    // Access the real backend data structure - this is the correct path
    const hotels = packageData?.hotels || {};
    

    
    if (Object.keys(hotels).length > 0) {
      // Transform the data structure to match our component expectations
      const transformedHotels = {};
      Object.entries(hotels).forEach(([day, hotelData]) => {
        if (hotelData && typeof hotelData === 'object') {

          
          // Get hotel information from the correct structure - matching the working logic
          const hotelInfo = hotelData.basicInfo || hotelData.hotelInfo?.basicInfo || {};
          const images = hotelData.photosAndVideos?.images || hotelData.images || hotelData.hotelInfo?.images || [];
          const roomInfo = hotelData.roomInfo || hotelData.selectedRoom || {};
          const mealPlanInfo = hotelData.mealPlan || hotelData.selectedMealPlan || {};
          
          // Get pricing information - this matches the working logic from ProductBookNow
          const baseRate = Number(roomInfo.baseRate) || 0;
          const b2cRates = hotelData.inventory?.b2c || {};
          

          
          transformedHotels[day] = {
            hotelInfo: {
              basicInfo: {
                propertyName: hotelInfo.propertyName || hotelData.hotelName || 'Premium Hotel',
                rating: hotelInfo.hotelStarRating || hotelInfo.rating || 4.5,
                location: hotelInfo.cityName || hotelInfo.location || hotelData.city || 'Destination',
                starRating: hotelInfo.hotelStarRating || hotelInfo.starRating || 4,
                amenities: hotelInfo.amenities || ['WiFi', 'AC', 'Restaurant', 'Spa', 'Gym'],
                address: hotelInfo.address || 'Hotel Address'
              },
              images: images.length > 0 ? images : [IMAGES.HIGH_QUALITY.HOTEL_1]
            },
            roomInfo: {
              roomName: roomInfo.roomName || 'Standard Room',
              mealPlan: mealPlanInfo.mealPlan || mealPlanInfo.name || 'Breakfast',
              baseRate: baseRate,
              b2cRates: b2cRates,
              roomType: roomInfo.roomType || 'Standard',
              occupancy: roomInfo.occupancy || '2 Adults'
            },
            checkIn: hotelData.checkIn || '15 Aug',
            checkOut: hotelData.checkOut || '18 Aug',
            nights: hotelData.nights || 1,
            city: hotelData.city || hotelInfo.cityName || 'Destination'
          };
        }
      });
      return transformedHotels;
    }
    
    // Fallback hotel data with more realistic information
    return {
      1: {
        hotelInfo: {
          basicInfo: {
            propertyName: 'The Allure Grand Resort (A River Side Resort and Spa)',
            rating: 4.5,
            location: 'Manali, Himachal Pradesh',
            starRating: 4,
            amenities: ['WiFi', 'AC', 'Restaurant', 'Spa', 'Gym', 'Swimming Pool', 'Mountain View'],
            address: 'Manali-Kullu Road, Manali, Himachal Pradesh'
          },
          images: [IMAGES.HIGH_QUALITY.HOTEL_1]
        },
        roomInfo: {
          roomName: 'Valley View Room',
          mealPlan: 'Lunch/Dinner',
          baseRate: 8500,
          b2cRates: {},
          roomType: 'Premium',
          occupancy: '2 Adults + 1 Child'
        },
        checkIn: '15 Aug',
        checkOut: '18 Aug',
        nights: 3,
        city: 'Manali'
      }
    };
  };

  const hotels = getHotelData();

  // Safety check for hotels
  if (!hotels || typeof hotels !== 'object') {
    return (
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="p-6 lg:p-8 border-b border-gray-100">
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">Stay At</h2>
          <p className="text-gray-600">Premium accommodations for your comfort</p>
        </div>
        <div className="p-6 lg:p-8">
          <p className="text-gray-500">Hotel information is being loaded...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
      
      {/* Section Header */}
      <div className="p-6 lg:p-8 border-b border-gray-100">
        <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">Stay At</h2>
        <p className="text-gray-600">Premium accommodations for your comfort</p>
      </div>

      {/* Hotel Cards */}
      <div className="p-6 lg:p-8 space-y-6">
        {Object.entries(hotels).map(([day, hotel]) => (
          <div key={day} className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all duration-300">
            
            {/* Hotel Header */}
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Building className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <span className="font-semibold text-gray-900 text-lg">Check-In At Premium Hotel In {hotel.city}</span>
                  <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4 text-blue-600" />
                      {hotel.nights} Night{hotel.nights > 1 ? 's' : ''} Stay
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-4 h-4 text-green-600" />
                      {hotel.roomInfo.occupancy}
                    </span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setShowHotelModal(true)}
                className="px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl text-sm font-medium hover:from-orange-600 hover:to-orange-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                CHANGE HOTEL
              </button>
            </div>

            {/* Hotel Details */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
              
              {/* Hotel Image - Larger and more prominent */}
              <div className="lg:col-span-2">
                <div className="relative h-64 rounded-xl overflow-hidden shadow-lg">
                  <img 
                    src={hotel.hotelInfo?.images?.[0] || IMAGES.HIGH_QUALITY.HOTEL_1} 
                    alt={hotel.hotelInfo?.basicInfo?.propertyName || 'Hotel'}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm px-3 py-2 rounded-lg shadow-lg flex items-center gap-2">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-bold text-gray-900">
                      {hotel.hotelInfo?.basicInfo?.rating || 4.5}/5
                    </span>
                  </div>
                  <div className="absolute bottom-3 right-3 bg-blue-600 text-white px-3 py-1 rounded-lg text-sm font-semibold">
                    {hotel.hotelInfo?.basicInfo?.starRating || 4}★ Hotel
                  </div>
                </div>
              </div>

              {/* Hotel Information - Better proportioned */}
              <div className="lg:col-span-3 space-y-4">
                
                {/* Hotel Name & Location - More compact */}
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {hotel.hotelInfo?.basicInfo?.propertyName || 'The Allure Grand Resort (A River Side Resort and Spa)'}
                  </h3>
                  <div className="flex items-center gap-2 text-gray-600 mb-3">
                    <MapPin className="w-4 h-4 text-blue-600" />
                    <span className="font-medium text-sm">{hotel.hotelInfo?.basicInfo?.location || 'Manali, Himachal Pradesh'}</span>
                  </div>
                  
                  {/* Hotel Amenities - More compact */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {hotel.hotelInfo?.basicInfo?.amenities?.slice(0, 4).map((amenity, index) => (
                      <span key={index} className="bg-orange-50 text-orange-700 px-2 py-1 rounded-md text-xs font-medium border border-orange-200">
                        {amenity === 'WiFi' && <Wifi className="w-3 h-3 inline mr-1" />}
                        {amenity === 'AC' && <span className="text-xs mr-1">❄️</span>}
                        {amenity === 'Restaurant' && <span className="text-xs mr-1">🍽️</span>}
                        {amenity === 'Spa' && <span className="text-xs mr-1">💆</span>}
                        {amenity === 'Gym' && <span className="text-xs mr-1">💪</span>}
                        {amenity === 'Swimming Pool' && <span className="text-xs mr-1">🏊</span>}
                        {amenity === 'Mountain View' && <span className="text-xs mr-1">🏔️</span>}
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Check-in/Check-out Dates - More compact */}
                <div className="bg-gradient-to-r from-orange-50 to-orange-100 rounded-lg p-3 border border-orange-200">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                        <Calendar className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <span className="text-xs text-gray-600 font-medium">Check In</span>
                        <p className="font-bold text-gray-900 text-sm">{hotel.checkIn || '15 Aug'}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center">
                        <Calendar className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <span className="text-xs text-gray-600 font-medium">Check Out</span>
                        <p className="font-bold text-gray-900 text-sm">{hotel.checkOut || '18 Aug'}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Room & Meal Plan - More compact */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  
                  {/* Room Type */}
                  <div className="bg-orange-50 rounded-lg p-3 border border-orange-200">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-gray-900 text-sm">Room Type</h4>
                      <button 
                        onClick={() => setShowRoomModal(true)}
                        className="text-orange-600 hover:text-orange-700 text-xs font-medium flex items-center gap-1 hover:underline"
                      >
                        <Edit3 className="w-3 h-3" />
                        Modify
                      </button>
                    </div>
                    <div className="flex items-center gap-2 mb-1">
                      <CheckCircle className="w-3 h-3 text-green-600" />
                      <span className="text-gray-700 font-medium text-sm">{hotel.roomInfo?.roomName || 'Valley View Room'}</span>
                    </div>
                    <div className="text-xs text-gray-600">
                      <span className="font-medium">Type:</span> {hotel.roomInfo?.roomType || 'Premium'}
                    </div>
                    <div className="text-xs text-gray-600">
                      <span className="font-medium">Occupancy:</span> {hotel.roomInfo?.occupancy || '2 Adults'}
                    </div>
                  </div>

                  {/* Meal Plan */}
                  <div className="bg-orange-50 rounded-lg p-3 border border-orange-200">
                    <h4 className="font-semibold text-gray-900 mb-2 text-sm">Meal Plan</h4>
                    <div className="flex items-center gap-2 mb-1">
                      <CheckCircle className="w-3 h-3 text-green-600" />
                      <span className="text-gray-700 font-medium text-sm">{hotel.roomInfo?.mealPlan || 'Lunch/Dinner'}</span>
                      <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Included</span>
                    </div>
                    <div className="text-xs text-gray-600">
                      <span className="font-medium">Plan:</span> Full Board
                    </div>
                    <div className="text-xs text-gray-600">
                      <span className="font-medium">Timing:</span> 7:00 AM - 10:00 PM
                    </div>
                  </div>

                </div>

                {/* Pricing Information */}
                <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-xl p-6 border border-green-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-sm text-gray-600 font-medium">Room Rate (Per Night)</span>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-3xl font-bold text-green-900">
                          ₹{hotel.roomInfo?.baseRate?.toLocaleString('en-IN') || '8,500'}
                        </span>
                        <span className="text-sm text-gray-500">
                          for {hotel.nights} night{hotel.nights > 1 ? 's' : ''}
                        </span>
                      </div>
                      <div className="text-sm text-gray-600 mt-2">
                        <span className="font-medium">Total:</span> ₹{(hotel.roomInfo?.baseRate * hotel.nights)?.toLocaleString('en-IN') || '25,500'}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center">
                        <Building className="w-8 h-8 text-white" />
                      </div>
                    </div>
                  </div>
                </div>

              </div>

            </div>

          </div>
        ))}
      </div>

      {/* Warning Notice */}
      <div className="px-6 lg:px-8 pb-6 lg:pb-8">
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></div>
            <p className="text-sm text-yellow-800">
              <strong>Note:</strong> These hotels are subject to availability. In case of unavailability, 
              the equivalent hotel will be provided and you can also choose the hotel category according to your convenience.
            </p>
          </div>
        </div>
      </div>

      {/* Hotel Selection Modal */}
      {showHotelModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 max-w-3xl w-full mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-semibold text-gray-900">Select Hotel</h3>
              <button 
                onClick={() => setShowHotelModal(false)}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                ✕
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="border-2 border-gray-200 rounded-xl p-6 hover:border-blue-300 cursor-pointer transition-all duration-300 hover:shadow-lg">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center">
                    <Building className="w-8 h-8 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-gray-900">The Allure Grand Resort</h4>
                    <p className="text-sm text-gray-600 mb-2">Premium 4.5★ Resort with Valley View</p>
                    <div className="flex items-center gap-2">
                      <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">Premium</span>
                      <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">4.5★</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-green-600">₹8,500</div>
                    <div className="text-sm text-gray-500">per night</div>
                  </div>
                </div>
              </div>
              
              <div className="border-2 border-gray-200 rounded-xl p-6 hover:border-blue-300 cursor-pointer transition-all duration-300 hover:shadow-lg">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-green-200 rounded-lg flex items-center justify-center">
                    <Building className="w-8 h-8 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-gray-900">Manali Heights Hotel</h4>
                    <p className="text-sm text-gray-600 mb-2">Luxury 4.3★ Hotel with Mountain Views</p>
                    <div className="flex items-center gap-2">
                      <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Luxury</span>
                      <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">4.3★</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-green-600">₹7,200</div>
                    <div className="text-sm text-gray-500">per night</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-8 flex gap-4">
              <button 
                onClick={() => setShowHotelModal(false)}
                className="flex-1 px-6 py-3 border-2 border-gray-300 rounded-xl hover:bg-gray-50 font-medium transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => setShowHotelModal(false)}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 font-medium transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Select Hotel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Room Selection Modal */}
      {showRoomModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 max-w-3xl w-full mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-semibold text-gray-900">Select Room Type</h3>
              <button 
                onClick={() => setShowRoomModal(false)}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                ✕
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="border-2 border-gray-200 rounded-xl p-6 hover:border-blue-300 cursor-pointer transition-all duration-300 hover:shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-lg font-bold text-gray-900">Valley View Room</h4>
                    <p className="text-sm text-gray-600 mb-2">Premium room with valley views</p>
                    <div className="flex items-center gap-2">
                      <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">Premium</span>
                      <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Mountain View</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-green-600">₹8,500</div>
                    <div className="text-sm text-gray-500">per night</div>
                  </div>
                </div>
              </div>
              
              <div className="border-2 border-gray-200 rounded-xl p-6 hover:border-blue-300 cursor-pointer transition-all duration-300 hover:shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-lg font-bold text-gray-900">Deluxe Room</h4>
                    <p className="text-sm text-gray-600 mb-2">Comfortable room with city views</p>
                    <div className="flex items-center gap-2">
                      <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Standard</span>
                      <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">City View</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-green-600">₹6,800</div>
                    <div className="text-sm text-gray-500">per night</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-8 flex gap-4">
              <button 
                onClick={() => setShowRoomModal(false)}
                className="flex-1 px-6 py-3 border-2 border-gray-300 rounded-xl hover:bg-gray-50 font-medium transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => setShowRoomModal(false)}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 font-medium transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Select Room
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default HotelSelection;

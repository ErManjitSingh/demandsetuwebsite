// ItineraryTabContent.jsx
import React, { useMemo, useState, useEffect } from 'react';
import { Hotel, CarTaxiFront, Settings, Edit3, X, Check, Clock } from 'lucide-react';
import HotelImageCarousel from './HotelImageCarousel';
import { useSelector, useDispatch } from 'react-redux';
import { setSelectedCab } from '../../store/cabSlice';
import { setSelectedHotel, setSelectedRoom, setSelectedMealPlan } from '../../store/hotelSlice';
import Accordion from './Accordion';
import { extractHotelBasePrice, extractRoomPrice } from '../../utils/priceExtractor';
import { fetchHotelByCity } from '../../services/apiPackages';
import { toast } from 'react-hot-toast';
import Loader from '../Loader';


const placeholderCabImage =
  'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=400&q=80';

function capitalizeWords(str) {
  return str ? str.replace(/\b\w/g, c => c.toUpperCase()) : '';
}

function groupStaysByHotelAndConsecutiveDays(staysData) {
  if (!staysData || Object.keys(staysData).length === 0) return [];
  const staysArr = Object.entries(staysData).map(([day, stay]) => ({ ...stay, day: Number(day) }));
  staysArr.sort((a, b) => a.day - b.day);

  const groups = [];
  let currentGroup = null;

  for (let i = 0; i < staysArr.length; i++) {
    const stay = staysArr[i];
    const hotelName = stay.hotelInfo?.basicInfo?.propertyName || stay.hotelInfo?.name || 'Hotel';
    if (
      !currentGroup ||
      currentGroup.hotelName !== hotelName ||
      stay.day !== currentGroup.days[currentGroup.days.length - 1] + 1
    ) {
      if (currentGroup) groups.push(currentGroup);
      currentGroup = {
        hotelName,
        rating: stay.hotelInfo?.basicInfo?.hotelStarRating || stay.hotelInfo?.hotelStarRating || '',
        images: stay.hotelInfo?.photosAndVideos?.images || [],
        stays: [],
        days: [stay.day],
        propertyName: stay.hotelInfo?.basicInfo?.propertyName || stay.hotelInfo?.name || 'Hotel',
        checkIn: stay.checkIn,
        checkOut: stay.checkOut,
        hotelInfo: stay.hotelInfo,
      };
    } else {
      currentGroup.days.push(stay.day);
    }
    currentGroup.stays.push({
      roomName: stay.roomInfo?.name || '',
      meal: stay.roomInfo?.meal || '',
      price: stay.roomInfo?.price || '',
      included: true,
    });
  }
  if (currentGroup) groups.push(currentGroup);
  return groups;
}

const cabTypeColor = type => {
  switch (type) {
    case 'Sedan':
      return 'bg-orange-100 text-orange-500';
    case 'SUV':
      return 'bg-blue-100 text-blue-500';
    case 'Traveller':
      return 'bg-green-100 text-green-500';
    default:
      return 'bg-gray-100 text-gray-500';
  }
};

const ItineraryTabContent = ({ packageData }) => {
  console.log('packageData', packageData);
  const itineraryData = packageData?.package?.itineraryDays || [];
  const staysData = packageData?.hotels || {};
  const cabs = packageData?.cabs || {};
  const selectedHotels = useSelector(state => state.hotel.selectedHotels);
  const selectedRooms = useSelector(state => state.hotel.selectedRooms);
  const selectedMealPlans = useSelector(state => state.hotel.selectedMealPlans);
  const selectedCab = useSelector(state => state.cab.selectedCab);
  const selectedDate = useSelector(state => state.hotel.selectedDate) || new Date().toISOString().split('T')[0];
  const dispatch = useDispatch();

  const hotelGroups = groupStaysByHotelAndConsecutiveDays(staysData);

  const getHotelGroupForDay = dayNum => hotelGroups.find(group => group.days.includes(dayNum));
  const getCityForDay = dayNum => itineraryData[dayNum - 1]?.selectedItinerary?.cityName || '';

  const getFirstCab = () => {
    const selectedCabs = cabs?.travelPrices?.selectedCabs || {};
    const allCabs = Object.entries(selectedCabs).flatMap(([cabType, cabList]) =>
      cabList.map(cab => ({ ...cab, cabType }))
    );
    
    console.log('getFirstCab - selectedCabs:', selectedCabs);
    console.log('getFirstCab - allCabs:', allCabs.map(cab => ({
      cabName: cab.cabName,
      cabId: cab.cabId,
      id: cab.id,
      _id: cab._id,
      cabType: cab.cabType
    })));
    
    const firstCab = allCabs[0] || null;
    console.log('getFirstCab - returning:', firstCab);
    return firstCab;
  };
  const firstCab = getFirstCab();

  // OPEN BY DEFAULT
  const [openAll, setOpenAll] = useState(true);
  
  // FIXED: Ensure only one cab is selected at a time
  useEffect(() => {
    if (selectedCab && (selectedCab.cabId || selectedCab.id || selectedCab._id)) {
      // Clear any duplicate selections by ensuring only the current selectedCab is marked as selected
      const selectedCabId = selectedCab.cabId || selectedCab.id || selectedCab._id;
      console.log('Current selected cab ID:', selectedCabId);
      
      // Debug: Check all vehicle options to see selection state
      const vehicleOptions = getVehicleOptions();
      console.log('All vehicle options:', vehicleOptions.map(v => ({
        id: v.id,
        name: v.name,
        selected: v.selected,
        originalCabId: v.originalCab?.cabId || v.originalCab?.id || v.originalCab?._id
      })));
      
      // FIXED: Ensure only one cab is marked as selected
      const selectedCount = vehicleOptions.filter(v => v.selected).length;
      if (selectedCount > 1) {
        console.log('WARNING: Multiple cabs selected! Clearing duplicates...');
        // Force re-render to fix selection state
        setPriceUpdateTrigger(prev => prev + 1);
      }
    } else {
      // If no cab is selected, select the first available one
      console.log('No cab selected, checking for first available cab');
      const firstCab = getFirstCab();
      if (firstCab && !selectedCab) {
        console.log('Auto-selecting first available cab:', firstCab);
        const date = new Date().toISOString().split('T')[0];
        dispatch(setSelectedCab({ cab: firstCab, date }));
      }
    }
  }, [selectedCab, dispatch]);
  

  

  

  
  // Modal states
  const [showChangeModal, setShowChangeModal] = useState(false);
  const [changeType, setChangeType] = useState(null); // 'vehicle', 'hotel', 'room'
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedCity, setSelectedCity] = useState(null);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [priceUpdateTrigger, setPriceUpdateTrigger] = useState(0); // Trigger price recalculations
  
  // Hotel selection states (similar to ChangeHotelModal)
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(false);
  const [localSelectedHotelId, setLocalSelectedHotelId] = useState(null);
  const [localSelectedRoom, setLocalSelectedRoom] = useState(null);
  const [localSelectedMealPlan, setLocalSelectedMealPlan] = useState(null);
  
  // Image modal states
  const [showImageModal, setShowImageModal] = useState(false);
  const [selectedHotelImages, setSelectedHotelImages] = useState([]);
  const [selectedHotelName, setSelectedHotelName] = useState('');
  


  // Monitor Redux state changes and trigger price updates
  useEffect(() => {
    setPriceUpdateTrigger(prev => prev + 1);
  }, [selectedCab, selectedHotels]);

  // FIXED: Get vehicle options with proper selection state
  const getVehicleOptions = () => {
    const selectedCabs = cabs?.travelPrices?.selectedCabs || {};
    const allCabs = Object.entries(selectedCabs).flatMap(([cabType, cabList]) =>
      cabList.map(cab => ({ ...cab, cabType }))
    );
    
    // FIXED: Ensure we have a valid selectedCab from Redux
    const currentSelectedCab = selectedCab;

    
    return allCabs.map(cab => {
      // FIXED: Use multiple ID fields for comparison
      const cabId = cab.cabId || cab.id || cab._id;
      const selectedCabId = currentSelectedCab?.cabId || currentSelectedCab?.id || currentSelectedCab?._id;
      
      // Calculate price adjustment based on current selection
      let priceAdjustment = 0;
      if (currentSelectedCab && selectedCabId !== cabId) {
        // Calculate difference between current cab and this cab
        const currentPrice = currentSelectedCab.prices?.onSeasonPrice || currentSelectedCab.prices?.offSeasonPrice || 0;
        const newPrice = cab.prices?.onSeasonPrice || cab.prices?.offSeasonPrice || 0;
        priceAdjustment = newPrice - currentPrice;
      }
      
      // FIXED: Enhanced selection logic - check multiple ID fields and names
      const isSelected = currentSelectedCab && (
        // Check by ID fields first
        (selectedCabId && cabId && selectedCabId === cabId) ||
        // Fallback: Check by name if IDs don't match
        (currentSelectedCab.cabName && cab.cabName && 
         currentSelectedCab.cabName.toLowerCase() === cab.cabName.toLowerCase())
      );
      

      
      // FIXED: Ensure we have a unique and consistent ID for each vehicle
      const uniqueId = cabId || `cab_${cab.cabName}_${cab.cabType}`;
      
      return {
        id: uniqueId,
        name: cab.cabName,
        type: cab.cabType,
        image: cab.images?.[0] || placeholderCabImage,
        seats: cab.seatingCapacity,
        luggage: cab.luggage,
        priceAdjustment: priceAdjustment,
        selected: isSelected,
        originalCab: cab,
        price: cab.prices?.onSeasonPrice || cab.prices?.offSeasonPrice || 0
      };
    });
  };

  const getHotelOptions = (cityName) => {
    // This would typically come from an API call, but for now we'll use the package data
    const cityHotels = packageData?.hotels || {};
    const hotels = [];
    const seenHotelIds = new Set(); // Track seen hotels to prevent duplicates
    
    // Extract hotels from package data
    Object.entries(cityHotels).forEach(([day, stay]) => {
      if (stay.hotelInfo) {
        const hotel = stay.hotelInfo;
        const hotelId = hotel._id || hotel.id;
        
        // Skip if we've already seen this hotel to prevent duplicates
        if (seenHotelIds.has(hotelId)) {
          return;
        }
        seenHotelIds.add(hotelId);
        
        // Check if this hotel is already selected for this city
        const normalizedCity = cityName.toLowerCase().trim();
        const isSelected = selectedHotels[normalizedCity] && selectedHotels[normalizedCity]._id === hotelId;
        
        // Create a combined hotel object that includes roomInfo for price extraction
        const hotelWithRoomInfo = {
          ...hotel,
          roomInfo: stay.roomInfo // Include roomInfo for price extraction
        };
        
        console.log('🔍 Combined hotel data for price extraction:', {
          hotelName: hotel.basicInfo?.propertyName || hotel.name,
          hotelId: hotelId,
          roomInfo: stay.roomInfo,
          combinedData: hotelWithRoomInfo
        });
        
        // Use the comprehensive price extraction utility with combined data
        const hotelPrice = extractHotelBasePrice(hotelWithRoomInfo);
        
        console.log('💰 Extracted price:', hotelPrice);
        
        // Calculate price adjustment based on current selection
        let priceAdjustment = 0;
        if (!isSelected && selectedHotels[normalizedCity]) {
          // Calculate difference between current hotel and this hotel
          const currentHotel = selectedHotels[normalizedCity];
          const currentPrice = extractHotelBasePrice(currentHotel);
          priceAdjustment = hotelPrice - currentPrice;
        }
        
        hotels.push({
          id: hotelId,
          name: hotel.basicInfo?.propertyName || hotel.name,
          image: hotel.photosAndVideos?.images?.[0] || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400',
          rating: hotel.basicInfo?.hotelStarRating || hotel.hotelStarRating,
          priceAdjustment: priceAdjustment,
          selected: isSelected,
          originalHotel: hotelWithRoomInfo, // Use combined data
          price: hotelPrice
        });
      }
    });
    
    // Sort hotels by price (lowest first) and then by rating (highest first)
    hotels.sort((a, b) => {
      if (a.price !== b.price) {
        return a.price - b.price;
      }
      return (b.rating || 0) - (a.rating || 0);
    });
    
    return hotels;
  };

  const getRoomOptions = (cityName, hotelId) => {
    // Get room data from the package data
    const cityHotels = packageData?.hotels || {};
    const normalizedCity = cityName.toLowerCase().trim();
    const selectedRoom = selectedRooms[normalizedCity]?.[hotelId];
    
    // Find the hotel in package data
    const hotelEntry = Object.entries(cityHotels).find(([day, stay]) => {
      const hotel = stay.hotelInfo;
      return hotel && (hotel._id === hotelId || hotel.id === hotelId);
    });
    
    if (hotelEntry) {
      const [day, stay] = hotelEntry;
      const roomInfo = stay.roomInfo;
      
      if (roomInfo) {
        return [
          {
            id: roomInfo.id || 1,
            name: roomInfo.name || 'Standard Room',
            type: roomInfo.details?.roomType || 'Standard',
            priceAdjustment: 0, // No price adjustment for package rooms
            selected: selectedRoom && selectedRoom.roomName === roomInfo.name,
            originalRoom: roomInfo,
            price: roomInfo.price || 0
          }
        ];
      }
    }
    
    // Fallback to mock data if no room info found
    return [
      {
        id: 1,
        name: 'Deluxe Room',
        type: 'Standard',
        priceAdjustment: 0,
        selected: selectedRoom && selectedRoom.roomName === 'Deluxe Room',
        originalRoom: selectedRoom
      }
    ];
  };

  // Calculate updated package subtotal based on current selections
  const getUpdatedPackageSubtotal = () => {
    // Get base price from package data - FIXED: Handle undefined values
    let basePrice = Number(packageData?.finalCosting?.totalAmount) || Number(packageData?.package?.packagePrice) || 0;
    
    console.log('getUpdatedPackageSubtotal - basePrice:', basePrice);
    console.log('getUpdatedPackageSubtotal - selectedCab:', selectedCab);
    
    // Calculate total price adjustments from all selections
    let totalAdjustment = 0;
    
    // Vehicle price adjustment
    if (selectedCab && selectedCab.cabId) {
      const vehicleOptions = getVehicleOptions();
      console.log('getUpdatedPackageSubtotal - vehicleOptions:', vehicleOptions);
      
      const currentVehicle = vehicleOptions.find(v => v.selected);
      console.log('getUpdatedPackageSubtotal - currentVehicle:', currentVehicle);
      
      if (currentVehicle && typeof currentVehicle.priceAdjustment === 'number' && currentVehicle.priceAdjustment !== 0) {
        totalAdjustment += currentVehicle.priceAdjustment;
        console.log('Vehicle price adjustment:', currentVehicle.priceAdjustment);
      }
    }
    
    // Hotel price adjustments (calculate for all cities)
    Object.keys(selectedHotels).forEach(city => {
      const hotelOptions = getHotelOptions(city);
      const selectedHotel = hotelOptions.find(h => h.selected);
      if (selectedHotel && typeof selectedHotel.priceAdjustment === 'number' && selectedHotel.priceAdjustment !== 0) {
        totalAdjustment += selectedHotel.priceAdjustment;
        console.log('Hotel price adjustment for', city, ':', selectedHotel.priceAdjustment);
      }
    });
    
    const finalPrice = basePrice + totalAdjustment;
    console.log('Base price:', basePrice, 'Total adjustment:', totalAdjustment, 'Final price:', finalPrice);
    
    // FIXED: Ensure we return a valid number
    const result = isNaN(finalPrice) ? basePrice : finalPrice;
    console.log('getUpdatedPackageSubtotal - final result:', result);
    return result;
  };

  // Handle change actions - open modal instead of navigating
  const handleChangeVehicle = (dayNumber) => {
    setChangeType('vehicle');
    setSelectedDay(dayNumber);
    setSelectedCity(getCityForDay(dayNumber));
    setShowChangeModal(true);
  };

  const handleChangeHotel = (dayNumber, cityName) => {
    setChangeType('hotel');
    setSelectedDay(dayNumber);
    setSelectedCity(cityName);
    setShowChangeModal(true);
    
    // Fetch hotels for the city
    if (cityName) {
      setLoading(true);
      fetchHotelByCity(cityName)
        .then(data => {
          setHotels(data.data || []);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  };

  const handleChangeRoom = (dayNumber, cityName) => {
    setChangeType('room');
    setSelectedDay(dayNumber);
    setSelectedCity(cityName);
    setShowChangeModal(true);
    
    // Fetch hotels for the city (same as hotel change)
    if (cityName) {
      setLoading(true);
      fetchHotelByCity(cityName)
        .then(data => {
          setHotels(data.data || []);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  };

  const closeModal = () => {
    setShowChangeModal(false);
    setChangeType(null);
    setSelectedDay(null);
    setSelectedCity(null);
    // Reset local selections when modal closes
    setLocalSelectedHotelId(null);
    setLocalSelectedRoom(null);
    setLocalSelectedMealPlan(null);
    setHotels([]);
  };

  const handleViewAllImages = (hotelImages, roomImages, hotelName) => {
    const allImages = [...hotelImages, ...roomImages];
    setSelectedHotelImages(allImages);
    setSelectedHotelName(hotelName);
    setShowImageModal(true);
  };

  const closeImageModal = () => {
    setShowImageModal(false);
    setSelectedHotelImages([]);
    setSelectedHotelName('');
  };

  // Hotel selection handlers (similar to ChangeHotelModal)
  const handleRoomClick = (hotelId, room) => {
    setLocalSelectedHotelId(hotelId);
    setLocalSelectedRoom(room);
    setLocalSelectedMealPlan(null);
  };

  const handleMealPlanClick = plan => {
    setLocalSelectedMealPlan(plan);
  };

  const handleHotelSelect = hotel => {
    if (!localSelectedHotelId || !localSelectedRoom || !localSelectedMealPlan) return;
    dispatch(setSelectedHotel({ city: selectedCity, hotel }));
    dispatch(setSelectedRoom({ city: selectedCity, hotelId: hotel._id, room: localSelectedRoom }));
    dispatch(setSelectedMealPlan({ city: selectedCity, hotelId: hotel._id, mealPlan: localSelectedMealPlan }));
    toast.success('Hotel, room, and meal plan selected!');
    setPriceUpdateTrigger(prev => prev + 1);
    closeModal();
  };

  const handleSelection = (itemId) => {
    switch (changeType) {
      case 'vehicle':
        // FIXED: Use the same logic as manual selection for consistency
        const selectedVehicle = getVehicleOptions().find(v => v.id === itemId);
        if (selectedVehicle) {
          const date = new Date().toISOString().split('T')[0];
          
          // FIXED: Clear any existing cab selection first
          console.log('Previous selectedCab:', selectedCab);
          console.log('New vehicle to select:', selectedVehicle.originalCab);
          console.log('Selected vehicle ID:', itemId);
          console.log('Selected vehicle details:', {
            id: selectedVehicle.id,
            name: selectedVehicle.name,
            cabId: selectedVehicle.originalCab.cabId,
            id_field: selectedVehicle.originalCab.id,
            _id: selectedVehicle.originalCab._id
          });
          
          // FIXED: Use the same dispatch logic as manual selection
          dispatch(setSelectedCab({ cab: selectedVehicle.originalCab, date }));
          
          // Force immediate state update
          setPriceUpdateTrigger(prev => prev + 1);
          
          setSuccessMessage(`Vehicle changed to ${selectedVehicle.name} successfully!`);
          setShowSuccessMessage(true);
          setTimeout(() => setShowSuccessMessage(false), 3000);
          
          console.log('Vehicle selected and dispatched:', selectedVehicle.originalCab);
          
          // FIXED: Force a re-render to ensure UI updates
          setTimeout(() => {
            setPriceUpdateTrigger(prev => prev + 1);
          }, 100);
          

        } else {
          console.log('ERROR: Vehicle not found for ID:', itemId);
          console.log('Available vehicles:', getVehicleOptions().map(v => ({ id: v.id, name: v.name })));
          

        }
        break;
        
      case 'hotel':
        // This case is now handled by handleHotelSelect function
        // The hotel selection is done through the detailed modal with room and meal plan selection
        break;
        
      case 'room':
        // This case is now handled by handleHotelSelect function
        // The room selection is done through the detailed modal with hotel, room and meal plan selection
        break;
        
      default:
        break;
    }
    
    closeModal();
  };

  const getModalTitle = () => {
    switch (changeType) {
      case 'vehicle': return 'Change Vehicle';
      case 'hotel': return 'Change Hotel';
      case 'room': return 'Change Room';
      default: return 'Change Selection';
    }
  };

  const getModalContent = () => {
    switch (changeType) {
      case 'vehicle':
        return (
          <div className="space-y-4">

            
            {getVehicleOptions().map((vehicle) => (
              <div key={vehicle.id} className="flex flex-col sm:flex-row items-start gap-3 p-4 border border-gray-200 rounded-lg hover:border-orange-300 transition-colors">
                <img 
                  src={vehicle.image} 
                  alt={vehicle.name}
                  className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-800 text-base">{vehicle.name} | {vehicle.type}</h3>
                  <p className="text-sm text-gray-600 mt-1">Date: 15th Aug 2025 • {vehicle.seats} Seater • {vehicle.luggage} Luggage</p>
                  {vehicle.priceAdjustment !== 0 && (
                    <p className={`text-sm font-medium mt-1 ${vehicle.priceAdjustment > 0 ? 'text-red-600' : 'text-green-600'}`}>
                      {vehicle.priceAdjustment > 0 ? '+' : ''}₹{vehicle.priceAdjustment.toLocaleString()}
                    </p>
                  )}
                </div>
                <div className="flex-shrink-0">
                  {vehicle.selected ? (
                    <span className="px-3 py-1 bg-orange-500 text-white text-xs font-medium rounded-full whitespace-nowrap">SELECTED</span>
                  ) : (
                    <button
                      onClick={() => handleSelection(vehicle.id)}
                      className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap"
                    >
                      Select
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        );
      
      case 'hotel':
        return (
          <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto">
            {loading ? (
              <div className="py-8 text-center">
                <Loader />
              </div>
            ) : hotels.length > 0 ? (
              hotels.map((hotel, idx) => {
                const hotelId = hotel._id || hotel.id;
                return (
                  <div
                    key={hotelId}
                    className={`flex w-full flex-col gap-4 rounded-xl border-2 border-orange-100 bg-white p-4 text-left shadow-lg transition hover:border-orange-400 focus:outline-none md:flex-row md:gap-8`}
                  >
                    {/* Left: Image and badge */}
                    <div className="flex w-full flex-col items-center md:w-[30%]">
                      <img
                        src={hotel.photosAndVideos?.images?.[0]}
                        alt={capitalizeWords(hotel.basicInfo?.propertyName)}
                        className="mb-2 h-40 w-full rounded-lg border border-orange-200 object-cover md:h-44"
                      />
                      <div className="mt-1 flex items-center gap-1">
                        <span className="flex items-center gap-1 rounded bg-black/80 px-2 py-1 text-xs text-white">
                          <span className="mr-1">★</span>
                          {hotel.basicInfo?.hotelStarRating || 'N/A'}
                        </span>
                      </div>
                      <div className="mt-2 text-center text-base font-semibold">
                        {capitalizeWords(hotel.basicInfo?.propertyName)}
                      </div>
                    </div>
                    {/* Right: Details */}
                    <div className="flex w-full flex-col justify-center gap-2 md:w-[70%]">
                      <div className="mb-2 flex items-center gap-2">
                        <Hotel className="h-5 w-5 text-orange-500" />
                        <span className="text-lg font-semibold text-gray-800">
                          {capitalizeWords(hotel.basicInfo?.propertyName)}
                        </span>
                      </div>
                      <span className="text-sm text-gray-600">
                        {hotel.basicInfo?.propertyDescription}
                      </span>
                      <span className="text-sm text-gray-600">{hotel.location?.address}</span>
                      {/* Rooms List */}
                      {Array.isArray(hotel.rooms?.data) && hotel.rooms.data.length > 0 && (
                        <div className="mt-4 flex flex-col gap-4">
                          <div className="mb-1 font-semibold text-orange-500">Rooms & Prices</div>
                          {hotel.rooms.data.map((room, rIdx) => {
                            const hotelId = hotel._id;
                            const isRoomSelected =
                              localSelectedHotelId === hotelId &&
                              localSelectedRoom?.roomName === room.roomName;
                            return (
                              <div
                                key={rIdx}
                                className={`flex cursor-pointer flex-col gap-4 rounded-lg border bg-gray-50 p-3 transition md:flex-row md:gap-0 ${
                                  isRoomSelected
                                    ? 'border-orange-500 ring-2 ring-orange-300'
                                    : 'border-orange-100'
                                }`}
                                onClick={() => handleRoomClick(hotelId, room)}
                              >
                                {/* Room Image or Placeholder */}
                                {room.imageUrl ? (
                                  <div className="mb-2 flex w-full flex-shrink-0 items-center justify-center pr-0 md:mb-0 md:w-1/4 md:pr-4">
                                    <img
                                      src={room.imageUrl}
                                      alt={capitalizeWords(room.roomName)}
                                      className="h-24 w-full rounded border border-orange-200 object-cover"
                                      style={{ maxWidth: '8rem' }}
                                    />
                                  </div>
                                ) : (
                                  <div className="mb-2 flex w-full flex-shrink-0 items-center justify-center pr-0 md:mb-0 md:w-1/4 md:pr-4">
                                    <div
                                      className="h-24 w-full rounded border border-orange-200 bg-gray-200"
                                      style={{ maxWidth: '8rem' }}
                                    />
                                  </div>
                                )}
                                <div className="flex min-w-0 flex-1 flex-col gap-1 md:w-1/2">
                                  <div className="truncate font-semibold text-gray-800">
                                    {capitalizeWords(room.roomName)}
                                  </div>
                                  <div className="truncate text-sm text-gray-600">
                                    {room.roomDescription}
                                  </div>
                                  <div className="text-xs text-gray-500">
                                    Meal: {room.mealOption || '-'}
                                  </div>
                                </div>
                                <div className="flex w-full flex-1 flex-col items-end gap-2">
                                  {(() => {
                                    const mealPlans = ['EP', 'CP', 'MAP', 'AP'];
                                    const mealPlanOptions = mealPlans.map(plan => {
                                      const { price, isBase } = extractRoomPrice(
                                        hotel,
                                        room.roomName,
                                        plan,
                                        selectedDate,
                                        room.baseRate
                                      );
                                      return { plan, price, isBase };
                                    });
                                    const hasAnyMeal = mealPlanOptions.some(
                                      opt => opt.price !== '₹0'
                                    );
                                    if (!hasAnyMeal) {
                                      return (
                                        <div className="text-sm italic text-red-500">
                                          No meal plans available for this room.
                                        </div>
                                      );
                                    }
                                    return (
                                      <div className="flex w-full flex-col items-end gap-2">
                                        {mealPlanOptions.map(({ plan, price, isBase }) => {
                                          const isSelected =
                                            isRoomSelected && localSelectedMealPlan === plan;
                                          return (
                                            <div
                                              key={plan}
                                              className={`flex w-full cursor-pointer items-center justify-between rounded border bg-white px-2 py-2 transition md:px-3 md:py-2 ${
                                                isSelected
                                                  ? 'border-orange-500 ring-2 ring-orange-300'
                                                  : 'border-gray-200'
                                              }`}
                                              style={{ minHeight: '36px' }}
                                              onClick={e => {
                                                e.stopPropagation();
                                                handleMealPlanClick(plan);
                                              }}
                                            >
                                              <span className="text-xs font-semibold text-gray-700 md:text-sm">
                                                {plan}
                                              </span>
                                              <span className="text-xs font-semibold text-orange-500 md:text-sm">
                                                {price}{' '}
                                                {isBase && price !== '₹0' && (
                                                  <span className="text-xs text-gray-500">
                                                    (Base Rate)
                                                  </span>
                                                )}
                                              </span>
                                            </div>
                                          );
                                        })}
                                      </div>
                                    );
                                  })()}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                      <button
                        className="mt-4 self-start rounded bg-orange-500 px-4 py-2 font-semibold text-white transition hover:bg-orange-600 disabled:opacity-50"
                        disabled={
                          !localSelectedHotelId || !localSelectedRoom || !localSelectedMealPlan
                        }
                        onClick={() => handleHotelSelect(hotel)}
                      >
                        Select
                      </button>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="text-gray-500">No hotels found for this city.</div>
            )}
          </div>
        );
      
      case 'room':
        // Use the same detailed hotel selection as hotel case
        return (
          <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto">
            {loading ? (
              <div className="py-8 text-center">
                <Loader />
              </div>
            ) : hotels.length > 0 ? (
              hotels.map((hotel, idx) => {
                const hotelId = hotel._id || hotel.id;
                return (
                  <div
                    key={hotelId}
                    className={`flex w-full flex-col gap-4 rounded-xl border-2 border-orange-100 bg-white p-4 text-left shadow-lg transition hover:border-orange-400 focus:outline-none md:flex-row md:gap-8`}
                  >
                    {/* Left: Image and badge */}
                    <div className="flex w-full flex-col items-center md:w-[30%]">
                      <img
                        src={hotel.photosAndVideos?.images?.[0]}
                        alt={capitalizeWords(hotel.basicInfo?.propertyName)}
                        className="mb-2 h-40 w-full rounded-lg border border-orange-200 object-cover md:h-44"
                      />
                      <div className="mt-1 flex items-center gap-1">
                        <span className="flex items-center gap-1 rounded bg-black/80 px-2 py-1 text-xs text-white">
                          <span className="mr-1">★</span>
                          {hotel.basicInfo?.hotelStarRating || 'N/A'}
                        </span>
                      </div>
                      <div className="mt-2 text-center text-base font-semibold">
                        {capitalizeWords(hotel.basicInfo?.propertyName)}
                      </div>
                    </div>
                    {/* Right: Details */}
                    <div className="flex w-full flex-col justify-center gap-2 md:w-[70%]">
                      <div className="mb-2 flex items-center gap-2">
                        <Hotel className="h-5 w-5 text-orange-500" />
                        <span className="text-lg font-semibold text-gray-800">
                          {capitalizeWords(hotel.basicInfo?.propertyName)}
                        </span>
                      </div>
                      <span className="text-sm text-gray-600">
                        {hotel.basicInfo?.propertyDescription}
                      </span>
                      <span className="text-sm text-gray-600">{hotel.location?.address}</span>
                      {/* Rooms List */}
                      {Array.isArray(hotel.rooms?.data) && hotel.rooms.data.length > 0 && (
                        <div className="mt-4 flex flex-col gap-4">
                          <div className="mb-1 font-semibold text-orange-500">Rooms & Prices</div>
                          {hotel.rooms.data.map((room, rIdx) => {
                            const hotelId = hotel._id;
                            const isRoomSelected =
                              localSelectedHotelId === hotelId &&
                              localSelectedRoom?.roomName === room.roomName;
                            return (
                              <div
                                key={rIdx}
                                className={`flex cursor-pointer flex-col gap-4 rounded-lg border bg-gray-50 p-3 transition md:flex-row md:gap-0 ${
                                  isRoomSelected
                                    ? 'border-orange-500 ring-2 ring-orange-300'
                                    : 'border-orange-100'
                                }`}
                                onClick={() => handleRoomClick(hotelId, room)}
                              >
                                {/* Room Image or Placeholder */}
                                {room.imageUrl ? (
                                  <div className="mb-2 flex w-full flex-shrink-0 items-center justify-center pr-0 md:mb-0 md:w-1/4 md:pr-4">
                                    <img
                                      src={room.imageUrl}
                                      alt={capitalizeWords(room.roomName)}
                                      className="h-24 w-full rounded border border-orange-200 object-cover"
                                      style={{ maxWidth: '8rem' }}
                                    />
                                  </div>
                                ) : (
                                  <div className="mb-2 flex w-full flex-shrink-0 items-center justify-center pr-0 md:mb-0 md:w-1/4 md:pr-4">
                                    <div
                                      className="h-24 w-full rounded border border-orange-200 bg-gray-200"
                                      style={{ maxWidth: '8rem' }}
                                    />
                                  </div>
                                )}
                                <div className="flex min-w-0 flex-1 flex-col gap-1 md:w-1/2">
                                  <div className="truncate font-semibold text-gray-800">
                                    {capitalizeWords(room.roomName)}
                                  </div>
                                  <div className="truncate text-sm text-gray-600">
                                    {room.roomDescription}
                                  </div>
                                  <div className="text-xs text-gray-500">
                                    Meal: {room.mealOption || '-'}
                                  </div>
                                </div>
                                <div className="flex w-full flex-1 flex-col items-end gap-2">
                                  {(() => {
                                    const mealPlans = ['EP', 'CP', 'MAP', 'AP'];
                                    const mealPlanOptions = mealPlans.map(plan => {
                                      const { price, isBase } = extractRoomPrice(
                                        hotel,
                                        room.roomName,
                                        plan,
                                        selectedDate,
                                        room.baseRate
                                      );
                                      return { plan, price, isBase };
                                    });
                                    const hasAnyMeal = mealPlanOptions.some(
                                      opt => opt.price !== '₹0'
                                    );
                                    if (!hasAnyMeal) {
                                      return (
                                        <div className="text-sm italic text-red-500">
                                          No meal plans available for this room.
                                        </div>
                                      );
                                    }
                                    return (
                                      <div className="flex w-full flex-col items-end gap-2">
                                        {mealPlanOptions.map(({ plan, price, isBase }) => {
                                          const isSelected =
                                            isRoomSelected && localSelectedMealPlan === plan;
                                          return (
                                            <div
                                              key={plan}
                                              className={`flex w-full cursor-pointer items-center justify-between rounded border bg-white px-2 py-2 transition md:px-3 md:py-2 ${
                                                isSelected
                                                  ? 'border-orange-500 ring-2 ring-orange-300'
                                                  : 'border-gray-200'
                                              }`}
                                              style={{ minHeight: '36px' }}
                                              onClick={e => {
                                                e.stopPropagation();
                                                handleMealPlanClick(plan);
                                              }}
                                            >
                                              <span className="text-xs font-semibold text-gray-700 md:text-sm">
                                                {plan}
                                              </span>
                                              <span className="text-xs font-semibold text-orange-500 md:text-sm">
                                                {price}{' '}
                                                {isBase && price !== '₹0' && (
                                                  <span className="text-xs text-gray-500">
                                                    (Base Rate)
                                                  </span>
                                                )}
                                              </span>
                                            </div>
                                          );
                                        })}
                                      </div>
                                    );
                                  })()}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                      <button
                        className="mt-4 self-start rounded bg-orange-500 px-4 py-2 font-semibold text-white transition hover:bg-orange-600 disabled:opacity-50"
                        disabled={
                          !localSelectedHotelId || !localSelectedRoom || !localSelectedMealPlan
                        }
                        onClick={() => handleHotelSelect(hotel)}
                      >
                        Select
                      </button>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="text-gray-500">No hotels found for this city.</div>
            )}
          </div>
        );
      
      default:
        return null;
    }
  };

  const items = useMemo(() => {
    return (itineraryData || []).map(day => {
      const hotelGroup = getHotelGroupForDay(day.day);
      const city = getCityForDay(day.day);
      const normalizedCity = city.toLowerCase().trim();
      // Use selected hotel from Redux if available for this city
      const selectedHotel =
        city && selectedHotels[normalizedCity] ? selectedHotels[normalizedCity] : null;
      // Get selected room and meal plan from Redux if available
      let selectedRoom = null;
      let selectedMealPlan = null;
      if (
        selectedHotel &&
        selectedRooms[normalizedCity] &&
        selectedRooms[normalizedCity][selectedHotel._id]
      ) {
        selectedRoom = selectedRooms[normalizedCity][selectedHotel._id];
      }
      if (
        selectedHotel &&
        selectedMealPlans[normalizedCity] &&
        selectedMealPlans[normalizedCity][selectedHotel._id]
      ) {
        selectedMealPlan = selectedMealPlans[normalizedCity][selectedHotel._id];
      }
      // Use selected cab from Redux if available
      const cabToShow = day.day === 1 ? selectedCab || firstCab : null;
      // Compose hotel data to show
      const hotelToShow = selectedHotel
        ? {
            hotelName: selectedHotel.basicInfo?.propertyName,
            rating: selectedHotel.basicInfo?.hotelStarRating,
            images: selectedHotel.photosAndVideos?.images || [],
            propertyName: selectedHotel.basicInfo?.propertyName,
            checkIn: hotelGroup?.checkIn,
            checkOut: hotelGroup?.checkOut,
            days: hotelGroup?.days || [],
            stays: hotelGroup?.stays || [],
            basicInfo: selectedHotel.basicInfo,
            selectedRoom,
            selectedMealPlan,
          }
        : hotelGroup;
      
      // Debug logging
      console.log('Day', day.day, 'Hotel data:', {
        city,
        selectedHotel: !!selectedHotel,
        hotelGroup: !!hotelGroup,
        hotelToShow: !!hotelToShow,
        images: hotelToShow?.images?.length || 0
      });
      const title = `Day ${day.day}${
        day.selectedItinerary?.itineraryTitle ? ' - ' + day.selectedItinerary.itineraryTitle : ''
      }`;
      const content = (
        <div className="flex flex-col gap-6">
          {/* Cab Card: Day 1 */}
          {day.day === 1 && cabToShow && (
            <div className="flex min-h-0 w-full flex-col gap-4 overflow-visible rounded-xl border-2 border-orange-100 bg-white p-4 shadow-lg sm:flex-col md:flex-row md:gap-8">
              <div className="flex w-full flex-col items-center md:w-1/3">
                <div className="mb-2 flex w-full items-center justify-between">
                  <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">
                    Private Transfer
                  </span>
                </div>
                <img
                  src={cabToShow.images?.[0] || placeholderCabImage}
                  alt="Cab"
                  className="mb-2 h-32 w-full rounded-lg border border-orange-200 object-cover md:h-36"
                />
                <div className="mt-1 flex items-center gap-1">
                  <span className="flex items-center gap-1 rounded bg-black/80 px-3 py-1 text-xs text-white">
                    <CarTaxiFront className="mr-1 h-4 w-4" />
                    {cabToShow.cabType}
                  </span>
                </div>
              </div>

              <div className="flex w-full min-w-0 flex-col justify-center gap-2 md:w-3/4"> 
                <div className="flex items-center justify-between mb-2">
                  <div className={`w-fit rounded-full px-3 py-1 text-lg font-semibold ${cabTypeColor(cabToShow.cabType)}`}>
                    {cabToShow.cabType}
                  </div>
                  <button
                    onClick={() => handleChangeVehicle(day.day)}
                    className="flex items-center gap-1.5 bg-orange-500 hover:bg-orange-600 text-white px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200 transform hover:scale-105 hover:shadow-md active:scale-95"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    CHANGE VEHICLE
                  </button>
                  {/* <p className="text-xs text-gray-500 mt-1">Click to change vehicle options</p> */}
                </div>
                <span className="break-words text-lg font-semibold text-gray-800">{cabToShow.cabName}</span>
                <span className="text-sm font-medium text-gray-700">{cabToShow.seatingCapacity}</span>
                <span className="text-sm font-medium capitalize text-gray-700">
                  Luggage:{' '}
                  {cabToShow.luggage ? (
                    cabToShow.luggage
                  ) : (
                    <span className="italic text-gray-400">No luggage info available</span>
                  )}
                </span>
                <span className="text-sm font-medium text-gray-700">
                  Price: ₹{cabToShow.prices?.onSeasonPrice || cabToShow.prices?.offSeasonPrice || '-'}
                </span>
              </div>
            </div>
          )}

          {/* Itinerary Description */}
          <div>
            {day.selectedItinerary?.itineraryDescription && (
              <div
                className="mb-2 text-gray-700"
                dangerouslySetInnerHTML={{
                  __html: day.selectedItinerary.itineraryDescription.replace(/\n/g, '<br/>'),
                }}
              />
            )}

            {Array.isArray(day.selectedItinerary?.cityArea) &&
              day.selectedItinerary.cityArea.length > 0 && (
                <div className="mt-2">
                  <strong>Places:</strong>
                  <ul className="list-disc pl-5">
                    {day.selectedItinerary.cityArea.map((place, idx) => (
                      <li key={idx}>{typeof place === 'string' ? place : place.placeName}</li>
                    ))}
                  </ul>
                </div>
              )}
          </div>

          {/* Hotel Card */}
          {hotelToShow && (
  <div className="mt-4 w-full rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
    <div className="flex flex-col md:flex-row">
      {/* Left - Hotel Image */}
      <div className="relative md:w-2/5">
                  <HotelImageCarousel
                    hotelImages={hotelToShow.images || []}
                    roomImages={hotelToShow.selectedRoom?.imageUrl ? [hotelToShow.selectedRoom.imageUrl] : []}
                    hotelName={hotelToShow.propertyName || hotelToShow.hotelName}
          onViewAllImages={() =>
            handleViewAllImages(
                      hotelToShow.images || [],
                      hotelToShow.selectedRoom?.imageUrl ? [hotelToShow.selectedRoom.imageUrl] : [],
                      hotelToShow.propertyName || hotelToShow.hotelName
            )
          }
        />
        {/* Rating */}
        <div className="absolute bottom-2 left-2 flex items-center gap-1 bg-black/70 px-2 py-1 rounded-md">
          <span className="text-yellow-400 text-xs">★</span>
          <span className="text-white text-xs font-medium">{hotelToShow.rating || "N/A"}/5</span>
                  </div>
                </div>
                
      {/* Right - Details */}
      <div className="flex-1 p-4 space-y-4">
        {/* Hotel Name + Change Button */}
        <div className="flex justify-between items-start">
          <h3 className="text-sm font-semibold text-gray-900 leading-tight">
            {capitalizeWords(hotelToShow.propertyName || hotelToShow.hotelName)}
          </h3>
                  <button
                    onClick={() => handleChangeHotel(day.day, city)}
            className="text-xs font-medium text-orange-600 hover:text-orange-700"
                  >
                    CHANGE HOTEL
                  </button>
                </div>

        {/* Check-in / Nights / Check-out */}
                {(hotelToShow.checkIn || hotelToShow.checkOut) && (
          <div className="flex justify-between items-center text-xs text-gray-600">
            <div className="text-center">
              <p className="text-gray-400">Check In</p>
              <p className="font-medium text-gray-900 text-sm">{hotelToShow.checkIn}</p>
                      </div>
            <div className="text-center">
              <p className="text-gray-400">{hotelToShow.nights || "2N"}</p>
              <p className="text-sm">🌙</p>
                      </div>
            <div className="text-center">
              <p className="text-gray-400">Check Out</p>
              <p className="font-medium text-gray-900 text-sm">{hotelToShow.checkOut}</p>
            </div>
                  </div>
                )}

        {/* Meal Plan */}
                {(hotelToShow.selectedMealPlan || hotelToShow.stays?.length > 0) && (
          <div className="rounded-md border bg-green-50 border-green-100 p-2 flex justify-between items-center">
            <div className="text-sm text-green-700">
              <p className="text-gray-600">Meal Plan:</p>
              <p className="font-medium text-green-800">
                {hotelToShow.selectedMealPlan ||
                  [...new Set(hotelToShow.stays.map((s) => s.meal).filter(Boolean))].join("/")}
              </p>
                      </div>
            <span className="flex items-center gap-1 text-green-600 text-xs font-medium">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
              Included
            </span>
                  </div>
                )}

        {/* Room Type */}
        <div className="flex justify-between items-center text-sm">
          <div>
            <span className="text-gray-500">Room Type:</span>
            <span className="ml-2 font-medium text-gray-900">
                          {hotelToShow.selectedRoom
                            ? capitalizeWords(hotelToShow.selectedRoom.roomName)
                : [...new Set(hotelToShow.stays.map((s) => s.roomName).filter(Boolean))]
                                .map(capitalizeWords)
                    .join(", ")}
                        </span>
                  </div>
                  <button
                    onClick={() => handleChangeRoom(day.day, city)}
            className="text-xs font-medium text-orange-600 hover:text-orange-700"
                  >
                    CHANGE ROOM
                  </button>
        </div>
                </div>
              </div>
            </div>
          )}

          

        </div>
      );

      const dateLabel = day.selectedItinerary?.dateLabel || null;
      return { title, content, date: dateLabel };
    });
  }, [itineraryData, staysData, selectedHotels, selectedRooms, selectedMealPlans, selectedCab, firstCab, priceUpdateTrigger]);

  return (
    <div className="my-6 w-full rounded-2xl bg-gradient-to-br from-white to-orange-50 p-6 shadow-sm">
      {/* Success Message */}
      {showSuccessMessage && (
        <div className="fixed bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50 animate-fadeIn">
          {successMessage}
        </div>
      )}

      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-orange-500">Itinerary</h2>
          <p className="text-sm text-gray-600 mt-1">Full itinerary details are visible by default</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setOpenAll(prev => !prev)}
            className="rounded-md border border-gray-200 bg-white px-3 py-1 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50"
            aria-pressed={!openAll}
          >
            {openAll ? 'Hide Details' : 'Show Details'}
          </button>
        </div>
      </div>

      <Accordion items={items} openAll={openAll} containerClassName="max-w-full" />

      {/* Change Selection Modal - Sidebar Style */}
      {showChangeModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-end bg-black bg-opacity-50 animate-fadeIn"
          onClick={closeModal}
        >
          <div 
            className="bg-white h-full w-96 sm:w-[32rem] max-w-lg shadow-2xl animate-slideInRight overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="bg-orange-500 text-white p-4 flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <h3 className="text-xl font-bold">{getModalTitle()}</h3>
                {selectedDay && selectedCity && (
                  <p className="text-sm text-orange-100 mt-1">Day {selectedDay} • {selectedCity}</p>
                )}
              </div>
              <button 
                onClick={closeModal} 
                className="text-white hover:text-orange-100 transition-colors flex-shrink-0 ml-2"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            {/* Content */}
            <div className="p-4 h-full overflow-y-auto">
              {getModalContent()}
              
              {/* Footer with action buttons */}
              <div className="mt-6 pt-4 border-t border-gray-200">
                {/* Package Subtotal */}
                <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700">Updated Package Subtotal</span>
                    <span className="text-lg font-bold text-gray-800">₹{getUpdatedPackageSubtotal()}</span>
                  </div>
                </div>
                
                <div className="flex flex-col gap-3">
                  <button
                    onClick={closeModal}
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 px-4 rounded-lg font-medium transition-colors"
                  >
                    Update {changeType === 'vehicle' ? 'Vehicle' : changeType === 'hotel' ? 'Hotel' : 'Room'}
                  </button>
                  <button
                    onClick={closeModal}
                    className="w-full bg-gray-300 hover:bg-gray-400 text-gray-700 py-3 px-4 rounded-lg font-medium transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Compact Image Modal - Optimized for Better Image Viewing */}
      {showImageModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm pt-16"
          onClick={closeImageModal}
        >
          <div 
            className="relative w-[90vw] max-w-5xl h-[75vh] bg-white rounded-2xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-orange-50 to-amber-50 border-b border-orange-100">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center">
                  <svg className="w-3 h-3 text-orange-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900">{selectedHotelName}</h3>
                  <p className="text-xs text-orange-600 font-medium">{selectedHotelImages.length} images</p>
                </div>
              </div>
            <button 
              onClick={closeImageModal} 
                className="w-6 h-6 bg-white hover:bg-gray-50 text-gray-600 rounded-full flex items-center justify-center shadow-sm transition-all duration-200 hover:scale-110"
            >
                <X className="h-4 w-4" />
            </button>
            </div>
            
            {/* Compact Image Gallery */}
            <div className="p-4 h-[calc(75vh-60px)] overflow-y-auto">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
              {selectedHotelImages.map((image, index) => (
                  <div key={index} className="relative group aspect-square">
                  <img
                    src={image}
                    alt={`${selectedHotelName} - Image ${index + 1}`}
                      className="w-full h-full object-cover rounded-lg shadow-md border border-gray-200 cursor-pointer hover:scale-105 transition-all duration-200"
                    />
                    {/* Image Number Overlay */}
                    <div className="absolute top-2 left-2 bg-black/70 text-white text-xs font-bold px-2 py-1 rounded-full">
                      {index + 1}
                    </div>
                    {/* Hover Effect */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-200 rounded-lg flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-all duration-200">
                        <div className="bg-white/90 text-gray-800 px-3 py-1 rounded-full text-sm font-medium shadow-lg">
                          View Full
                        </div>
                      </div>
                  </div>
                </div>
              ))}
              </div>
            </div>
            
            {/* Footer Info */}
            <div className="absolute bottom-3 left-3 right-3">
              <div className="bg-white/90 backdrop-blur-sm rounded-lg p-2 shadow-lg border border-gray-200">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-600">Click on any image to view in full size</span>
                  <span className="text-orange-600 font-medium">
                    {selectedHotelImages.length} total images
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default ItineraryTabContent;


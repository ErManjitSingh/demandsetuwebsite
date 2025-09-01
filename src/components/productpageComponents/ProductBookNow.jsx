import { Binoculars, CarTaxiFront, Hotel, Utensils } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { useEffect, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { setSelectedCab } from '../../store/cabSlice';

function formatINR(num) {
  if (typeof num !== 'number') return num;
  return 'INR ' + num.toLocaleString('en-IN', { maximumFractionDigits: 0 });
}

const ProductBookNow = ({ containerClassName = '', packageData }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  // Get search parameters from URL to maintain flow from homepage
  const urlDate = searchParams.get('date');
  const urlAdults = searchParams.get('adults');
  const urlChildren = searchParams.get('children');
  const urlTransport = searchParams.get('transport');
  
  // Get website price from packageData
  const transportCost = Number(packageData?.finalCosting?.breakdown?.transportCost) || 0;

  // Redux: get selected cab and date
  const selectedCab = useSelector(state => state.cab.selectedCab);
  const selectedDate = useSelector(state => state.cab.selectedDate);
  const selectedRooms = useSelector(state => state.hotel.selectedRooms);
  const selectedMealPlans = useSelector(state => state.hotel.selectedMealPlans);
  const selectedHotels = useSelector(state => state.hotel.selectedHotels);

  // Use URL date if available, otherwise use Redux date
  const effectiveDate = urlDate || selectedDate;
  
  // Calculate total guests from URL parameters
  const totalGuests = (parseInt(urlAdults) || 0) + (parseInt(urlChildren) || 0);

  // Get all cabs from packageData for default selection logic
  const selectedCabs = packageData?.cabs?.travelPrices?.selectedCabs || {};
  const allCabs = Object.entries(selectedCabs).flatMap(([cabType, cabs]) =>
    cabs.map(cab => ({ ...cab, cabType }))
  );

  // Helper to get cab price based on selected date
  function getCabPrice(cab, date) {
    if (!cab || !cab.prices) return 0;
    if (!date) return Number(cab.prices.onSeasonPrice) || 0;
    // Check if date is in onSeason or offSeason
    const onSeason = cab.seasonDates?.onSeason || [];
    const offSeason = cab.seasonDates?.offSeason || [];
    if (onSeason.includes(date)) return Number(cab.prices.onSeasonPrice) || 0;
    if (offSeason.includes(date)) return Number(cab.prices.offSeasonPrice) || 0;
    // Default to onSeason price
    return Number(cab.prices.onSeasonPrice) || 0;
  }

  // On first render, if selectedCab is not set, try to match transportCost
  const didAutoSelect = useRef(false);
  useEffect(() => {
    if (!selectedCab && allCabs.length > 0 && !didAutoSelect.current) {
      // Try to find a cab whose price matches transportCost for today
      const today = new Date().toISOString().split('T')[0];
      const matchCab = allCabs.find(cab => {
        const price = getCabPrice(cab, today);
        return price === transportCost;
      });
      if (matchCab) {
        dispatch(setSelectedCab({ cab: matchCab, date: today }));
        didAutoSelect.current = true;
      }
    }
  }, [selectedCab, allCabs, transportCost, dispatch]);

  // Robust rate lookup for hotel, room, meal plan, and date
  function getHotelRoomRate(hotel, room, mealPlan, date) {
    if (!hotel || !room || !mealPlan) return 0;
    const b2c = hotel.inventory?.b2c || {};
    // Robust room key match
    let roomKey = Object.keys(b2c).find(
      key => key.trim().toLowerCase() === room.roomName.trim().toLowerCase()
    );
    const roomInventory = roomKey ? b2c[roomKey] : undefined;
    if (!roomInventory) return Number(room.baseRate) || 0;
    // Robust meal plan key match
    let mealPlanKey = Object.keys(roomInventory.rates || {}).find(
      key => key.trim().toLowerCase() === mealPlan.trim().toLowerCase()
    );
    const rates = mealPlanKey ? roomInventory.rates[mealPlanKey] : undefined;
    if (!rates) return Number(room.baseRate) || 0;
    // Find the rate for the date
    const dateStr = date || new Date().toISOString().split('T')[0];
    const rateArr = rates['1'] || rates[1] || [];
    const rateObj = rateArr.find(r => r.date && r.date.startsWith(dateStr));
    if (rateObj && rateObj.value != null) return Number(rateObj.value);
    // Fallback: return base rate if no date match
    return Number(room.baseRate) || 0;
  }

  // Calculate the hotel cost for all cities
  let hotelTotal = 0;
  const places = packageData?.package?.packagePlaces || [];
  places.forEach(place => {
    const city = place.placeCover;
    const nights = place.nights ? Number(place.nights) : 1;
    const normalizedCity = city.toLowerCase().trim();
    const hotel = selectedHotels[normalizedCity];
    const hotelId = hotel?._id;
    const room = hotelId && selectedRooms[normalizedCity]?.[hotelId];
    const mealPlan = hotelId && selectedMealPlans[normalizedCity]?.[hotelId];
    const date = effectiveDate || new Date().toISOString().split('T')[0];
    if (hotel && room && mealPlan) {
      const rate = getHotelRoomRate(hotel, room, mealPlan, date);
      hotelTotal += rate * nights;
    } else {
      // If no hotel selected, use base rate from package data
      const baseHotelRate = packageData?.hotels?.[normalizedCity]?.baseRate || 0;
      if (baseHotelRate > 0) {
        hotelTotal += baseHotelRate * nights;
      }
    }
  });

  // Calculate the adjustment for cab changes
  let cabAdjustment = 0;
  let anyCabChanged = false;
  const selectedCabCost = selectedCab ? getCabPrice(selectedCab, effectiveDate) : transportCost;
  
  // Calculate cab adjustment properly
  if (selectedCab && selectedCabCost !== transportCost) {
    anyCabChanged = true;
    // If selected cab is more expensive, add the difference
    if (selectedCabCost > transportCost) {
      cabAdjustment = selectedCabCost - transportCost;
    } else {
      // If selected cab is cheaper, subtract the difference
      cabAdjustment = -(transportCost - selectedCabCost);
    }
  }

  // Calculate base package cost (without hotels and cabs)
  const basePackageCost = packageData?.finalCosting?.breakdown?.totalCost || 0;
  
  // Calculate total package cost including hotels and cabs
  let totalPackageCost = basePackageCost + hotelTotal + selectedCabCost;
  
  // Calculate per-person price based on guest count and room allocation
  // FIXED: More travelers = More rooms = Higher total cost
  const calculatePerPersonPrice = () => {
    if (totalGuests === 0) return totalPackageCost;
    
    let perPersonPrice;
    
    if (totalGuests <= 2) {
      // 1-2 people: pay full price (twin sharing)
      perPersonPrice = totalPackageCost;
    } else if (totalGuests <= 4) {
      // 3-4 people: 2 rooms needed, split cost
      perPersonPrice = Math.ceil(totalPackageCost / 2);
    } else if (totalGuests <= 6) {
      // 5-6 people: 3 rooms needed, split cost
      perPersonPrice = Math.ceil(totalPackageCost / 3);
    } else {
      // 7+ people: 4+ rooms needed, split cost
      perPersonPrice = Math.ceil(totalPackageCost / Math.ceil(totalGuests / 2));
    }
    
    return perPersonPrice;
  };

  // Get per-person price
  const perPersonPrice = calculatePerPersonPrice();
  
  // Calculate strikethrough price (30% markup)
  const strikedPrice = Math.round(perPersonPrice * 1.3);
  const saveAmount = strikedPrice - perPersonPrice;

  console.log('Pricing Debug:', {
    basePackageCost,
    hotelTotal,
    transportCost,
    selectedCabCost,
    cabAdjustment,
    totalPackageCost,
    totalGuests,
    perPersonPrice,
    strikedPrice,
    saveAmount
  });

  console.log('selectedHotelCost', hotelTotal);

  return (
    <div
      className={`my-8 w-full rounded-lg bg-gray-50 p-4 shadow-lg sm:p-6 md:p-8 ${containerClassName}`}
    >
      <div className="flex flex-col gap-6 rounded-lg bg-white p-4">
        <div className="w-full">
          {/* Enhanced Pricing Section - Inspired by Gtrip */}
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-base font-semibold text-gray-500 line-through md:text-lg">
                {formatINR(strikedPrice)}
              </span>
              <span className="text-orange-500 text-sm font-medium">
                saved {formatINR(saveAmount)}
              </span>
            </div>
            <span className="px-3 py-1 bg-blue-500 text-white text-xs font-bold rounded-lg">
              {Math.round((1 - perPersonPrice / strikedPrice) * 100)}% OFF
            </span>
          </div>
          
                      <div className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
              {formatINR(perPersonPrice)} per person
            </div>
          
          <div className="text-gray-600 text-sm mb-4">
            Twin sharing basis
          </div>
          
          <div className="text-gray-600 text-sm mb-4">
            {packageData?.package?.duration || "5 Nights/6 Days"} • Starting From: {packageData?.package?.pickupLocation || "Leh"}
          </div>
          
          {/* Inclusions with better styling */}
          <div className="mb-4 grid grid-cols-2 gap-3 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <Utensils className="h-4 w-4 text-orange-500" />
              <span>Meal</span>
            </div>
            <div className="flex items-center gap-2">
              <Hotel className="h-4 w-4 text-orange-500" />
              <span>Hotel</span>
            </div>
            <div className="flex items-center gap-2">
              <CarTaxiFront className="h-4 w-4 text-orange-500" />
              <span>Cab</span>
            </div>
            <div className="flex items-center gap-2">
              <Binoculars className="h-4 w-4 text-orange-500" />
              <span>Sightseeing</span>
            </div>
          </div>
          
          {/* Date & Room Modification - Inspired by Gtrip */}
          <div className="mb-4 p-3 bg-blue-50 rounded-lg">
            <div className="text-sm text-gray-700 mb-2">
              Change Date & Rooms as per your comfort
            </div>
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-600">
                {effectiveDate || "30 Aug - 5 Sep"}
              </div>
              <button className="text-blue-600 text-sm font-medium hover:text-blue-700 transition-colors">
                Modify
              </button>
            </div>
          </div>
        </div>

          

        {/* Action Buttons - Inspired by Gtrip */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button 
            onClick={() => {
              // Enquire functionality
              console.log('Enquire clicked');
            }}
            className="flex-1 px-6 py-3 border-2 border-orange-500 bg-white text-orange-500 font-semibold rounded-lg hover:bg-orange-50 transition-colors"
          >
            Enquire Now
          </button>
          <button 
            onClick={() => {
              // Get guest count from URL parameters or use defaults
              const urlParams = new URLSearchParams(window.location.search);
              const adults = parseInt(urlParams.get('adults')) || 1;
              const children = parseInt(urlParams.get('children')) || 0;
              const rooms = parseInt(urlParams.get('rooms')) || 1;
              const startDate = urlParams.get('date') || selectedDate || new Date().toISOString().split('T')[0];
              
              // Prepare booking data
              const bookingData = {
                packageData,
                guests: { adults, children },
                startDate,
                rooms,
                selectedCab,
                selectedHotels,
                selectedRooms,
                selectedMealPlans
              };
              
              // Navigate to booking page with data
              navigate('/booking', { state: { bookingData } });
            }}
            className="flex-1 px-6 py-3 bg-orange-500 text-white font-semibold rounded-lg hover:bg-orange-600 transition-colors"
          >
            Book Now
          </button>
        </div>
      </div>

      {/* add the form below this  */}
      <form className="mt-4 flex w-full flex-col gap-4 rounded-lg bg-white p-4 shadow-md">
        <div className="mb-2 text-lg font-semibold text-orange-600 md:text-xl">
          Escape to {packageData.package?.packageName || 'Package'} | Flights Inclusive Deal
        </div>
                  <div className="mb-1 text-2xl font-bold text-orange-500 md:text-3xl">
            {formatINR(perPersonPrice)}
            <span className="ml-2 text-base font-normal text-black line-through md:text-xl">
              {formatINR(strikedPrice)}
            </span>
            <span className="ml-2 text-xs text-green-700 md:text-sm">
              SAVE {formatINR(saveAmount)}
            </span>
          </div>
        <div className="mb-2 flex items-center gap-2">
          <span className="rounded bg-orange-500 px-3 py-1 text-xs font-bold text-white">
            upto {Math.round((1 - perPersonPrice / strikedPrice) * 100)}% off
          </span>
        </div>
        <div className="flex flex-col gap-3">
          <input
            type="text"
            required
            placeholder="Full Name*"
            className="rounded-md border border-orange-300 bg-white px-3 py-2 text-base placeholder-gray-700 focus:outline-none focus:ring-1 focus:ring-orange-400"
          />
          <input
            type="email"
            required
            placeholder="Email*"
            className="rounded-md border border-orange-300 bg-white px-3 py-2 text-base placeholder-gray-700 focus:outline-none focus:ring-1 focus:ring-orange-400"
          />
          <div className="flex gap-2">
            <select
              required
              className="w-20 rounded-md border border-orange-300 bg-white px-2 py-2 text-base focus:outline-none focus:ring-1 focus:ring-orange-400"
            >
              <option value="91">+91</option>
              <option value="1">+1</option>
              <option value="44">+44</option>
              <option value="61">+61</option>
              {/* Add more country codes as needed */}
            </select>
            <input
              type="tel"
              required
              placeholder="Mobile Number*"
              className="flex-1 rounded-md border border-orange-300 bg-white px-3 py-2 text-base placeholder-gray-700 focus:outline-none focus:ring-1 focus:ring-orange-400"
            />
          </div>
          <div className="flex w-full flex-col gap-2 sm:flex-row">
            <input
              type="date"
              required
              placeholder="Travel Date*"
              className="min-w-0 flex-1 rounded-md border border-orange-300 bg-white px-3 py-2 text-base focus:outline-none focus:ring-1 focus:ring-orange-400"
            />
            <input
              type="number"
              min="1"
              required
              placeholder="Travel Count*"
              className="min-w-0 flex-1 rounded-md border border-orange-300 bg-white px-3 py-2 text-base placeholder-gray-700 focus:outline-none focus:ring-1 focus:ring-orange-400"
            />
          </div>
          <textarea
            placeholder="Message..."
            className="min-h-[60px] resize-none rounded-md border border-orange-300 bg-white px-3 py-2 text-base placeholder-gray-700 focus:outline-none focus:ring-1 focus:ring-orange-400"
          />
        </div>
        <button
          type="button"
          onClick={() => {
            // Get guest count from URL parameters or use defaults
            const urlParams = new URLSearchParams(window.location.search);
            const adults = parseInt(urlParams.get('adults')) || 1;
            const children = parseInt(urlParams.get('children')) || 0;
            const rooms = parseInt(urlParams.get('rooms')) || 1;
            const startDate = urlParams.get('date') || selectedDate || new Date().toISOString().split('T')[0];
            
            // Prepare booking data
            const bookingData = {
              packageData,
              guests: { adults, children },
              startDate,
              rooms,
              selectedCab,
              selectedHotels,
              selectedRooms,
              selectedMealPlans
            };
            
            // Navigate to booking page with data
            navigate('/booking', { state: { bookingData } });
          }}
          className="mt-2 w-full rounded-lg bg-orange-500  py-2 text-2xl font-semibold  text-white shadow-lg transition duration-200 hover:bg-orange-600"
        >
          Book Now
        </button>
      </form>
    </div>
  );
};

export default ProductBookNow;

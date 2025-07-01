import { Binoculars, CarTaxiFront, Hotel, Utensils } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { useEffect, useRef } from 'react';
import { setSelectedCab } from '../../store/cabSlice';

function formatINR(num) {
  if (typeof num !== 'number') return num;
  return 'INR ' + num.toLocaleString('en-IN', { maximumFractionDigits: 0 });
}

const ProductBookNow = ({ containerClassName = '', packageData }) => {
  const dispatch = useDispatch();
  // Get website price from packageData
  const websitePrice = packageData?.finalCosting?.finalPrices?.website || 68550; // fallback to static
  const transportCost = Number(packageData?.finalCosting?.breakdown?.transportCost) || 0;
  const orginalHotelCost = Number(packageData?.finalCosting?.breakdown?.hotelCost) || 0;

  // Redux: get selected cab and date
  const selectedCab = useSelector(state => state.cab.selectedCab);
  const selectedDate = useSelector(state => state.cab.selectedDate);
  const selectedRooms = useSelector(state => state.hotel.selectedRooms);
  const selectedMealPlans = useSelector(state => state.hotel.selectedMealPlans);
  const selectedHotels = useSelector(state => state.hotel.selectedHotels);
  const selectedHotelIds = useSelector(state => state.hotel.selectedHotelIds);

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

  // Helper to get backend room price for a city (sum for all days in that city)
  function getBackendRoomPriceForCity(city) {
    const itineraryDays = packageData.package?.itineraryDays || [];
    const hotelsData = packageData.hotels || {};
    // Find all days for this city
    const daysForCity = itineraryDays
      .map((day, idx) => ({ ...day, idx }))
      .filter(
        day => day.selectedItinerary?.cityName?.toLowerCase().trim() === city.toLowerCase().trim()
      );
    let total = 0;
    daysForCity.forEach(day => {
      const stay = hotelsData[day.idx + 1] || hotelsData[day.idx]; // hotels keys may be 1-based or 0-based
      if (stay && stay.roomInfo && stay.roomInfo.price) {
        total += Number(stay.roomInfo.price);
      }
    });
    return total;
  }

  function getRoomPrice(room, mealPlan) {
    if (!room) return 0;
    // If you have meal plan-based pricing, adjust here
    return Number(room.price) || 0;
  }

  // Calculate the adjustment for hotel/room changes
  let hotelAdjustment = 0;
  let anyHotelChanged = false;
  const places = packageData?.package?.packagePlaces || [];
  places.forEach(place => {
    const city = place.placeCover;
    const nights = place.nights ? Number(place.nights) : 1;
    const normalizedCity = city.toLowerCase().trim();

    // console.log('selectedHotelIds keys:', Object.keys(selectedHotelIds));
    // console.log('selectedRooms keys:', Object.keys(selectedRooms));
    // console.log('Looking up city:', normalizedCity);
    // Always use normalizedCity for lookups
    const hotelId = selectedHotelIds[normalizedCity];
    const selectedRoom = hotelId && selectedRooms[normalizedCity]?.[hotelId];
    const selectedMealPlan = hotelId && selectedMealPlans[normalizedCity]?.[hotelId];
    if (selectedRoom) {
      anyHotelChanged = true;
      const backendPrice = getBackendRoomPriceForCity(city);
      const selectedPrice = getRoomPrice(selectedRoom, selectedMealPlan) * nights;
      hotelAdjustment += selectedPrice - backendPrice;
    }
  });

  // Calculate the adjustment for cab changes
  let cabAdjustment = 0;
  let anyCabChanged = false;
  const selectedCabCost = selectedCab ? getCabPrice(selectedCab, selectedDate) : 0;
  if (selectedCabCost > 0) {
    anyCabChanged = true;
    cabAdjustment -= transportCost;
    cabAdjustment += selectedCabCost;
  }

  // Final adjusted total
  let adjustedTotal = websitePrice;
  if (anyHotelChanged) adjustedTotal += hotelAdjustment;
  if (anyCabChanged) adjustedTotal += cabAdjustment;

  const strikedPrice = Math.round(adjustedTotal * 1.3);
  const saveAmount = strikedPrice - adjustedTotal;

  console.log('selectedHotelCost', hotelAdjustment + orginalHotelCost);

  return (
    <div
      className={`w-full bg-gray-50 rounded-lg shadow-lg p-4 sm:p-6 md:p-8 my-8 ${containerClassName}`}
    >
      <div className="flex flex-col gap-6 bg-white p-4 rounded-lg">
        <div className="w-full">
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2 mb-4">
            <span className="text-gray-500 line-through text-base md:text-lg font-semibold">
              {formatINR(strikedPrice)}
            </span>
            <span className="text-orange-500 text-base md:text-lg font-bold">
              {Math.round((1 - adjustedTotal / strikedPrice) * 100)}% OFF
            </span>
          </div>
          <div className="text-xl md:text-2xl font-bold text-orange-500 mb-4">
            {formatINR(adjustedTotal)}{' '}
            <span className="text-base md:text-xl font-normal text-black">Per Adult</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 md:flex md:flex-wrap md:items-center text-base md:text-lg font-medium mb-4">
            <span className="flex items-center">
              <Utensils className="mr-1 w-5 h-5" /> Meal
            </span>
            <span className="flex items-center">
              <CarTaxiFront className="mr-1 w-5 h-5" /> Cab
            </span>
            <span className="flex items-center">
              <Binoculars className="mr-1 w-5 h-5" /> Sightseeing
            </span>
            <span className="flex items-center">
              <Hotel className="mr-1 w-5 h-5" /> Hotel
            </span>
          </div>
        </div>
        <div className="text-base font-medium text-gray-700 mb-2">
          Hotel Cost:{' '}
          {formatINR(anyHotelChanged ? hotelAdjustment + orginalHotelCost : orginalHotelCost)}
        </div>
        <div className="text-base font-medium text-gray-700 mb-2">
          Cab Cost: {formatINR(anyCabChanged ? selectedCabCost : transportCost)}
        </div>
        <button className="w-full bg-orange-500 hover:bg-orange-600 text-white text-2xl  font-semibold py-2  rounded-lg transition duration-200">
          Book Now
        </button>
      </div>

      {/* add the form below this  */}
      <form className="w-full bg-white rounded-lg p-4 flex flex-col gap-4 shadow-md mt-4">
        <div className="text-lg md:text-xl font-semibold text-orange-600 mb-2">
          Escape to {packageData.package?.packageName || 'Package'} | Flights Inclusive Deal
        </div>
        <div className="text-2xl md:text-3xl font-bold text-orange-500 mb-1">
          {formatINR(adjustedTotal)}
          <span className="text-base md:text-xl font-normal text-black line-through ml-2">
            {formatINR(strikedPrice)}
          </span>
          <span className="text-xs md:text-sm text-green-700 ml-2">
            SAVE {formatINR(saveAmount)}
          </span>
        </div>
        <div className="flex items-center gap-2 mb-2">
          <span className="bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded">
            upto {Math.round((1 - adjustedTotal / strikedPrice) * 100)}% off
          </span>
        </div>
        <div className="flex flex-col gap-3">
          <input
            type="text"
            required
            placeholder="Full Name*"
            className="rounded-md px-3 py-2 bg-white border border-orange-300 placeholder-gray-700 text-base focus:outline-none focus:ring-1 focus:ring-orange-400"
          />
          <input
            type="email"
            required
            placeholder="Email*"
            className="rounded-md px-3 py-2 bg-white border border-orange-300 placeholder-gray-700 text-base focus:outline-none focus:ring-1 focus:ring-orange-400"
          />
          <div className="flex gap-2">
            <select
              required
              className="rounded-md px-2 py-2 bg-white border border-orange-300 text-base focus:outline-none focus:ring-1 focus:ring-orange-400 w-20"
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
              className="flex-1 rounded-md px-3 py-2 bg-white border border-orange-300 placeholder-gray-700 text-base focus:outline-none focus:ring-1 focus:ring-orange-400"
            />
          </div>
          <div className="flex flex-col sm:flex-row gap-2 w-full">
            <input
              type="date"
              required
              placeholder="Travel Date*"
              className="flex-1 rounded-md px-3 py-2 bg-white border border-orange-300 text-base focus:outline-none focus:ring-1 focus:ring-orange-400 min-w-0"
            />
            <input
              type="number"
              min="1"
              required
              placeholder="Travel Count*"
              className="flex-1 rounded-md px-3 py-2 bg-white border border-orange-300 placeholder-gray-700 text-base focus:outline-none focus:ring-1 focus:ring-orange-400 min-w-0"
            />
          </div>
          <textarea
            placeholder="Message..."
            className="rounded-md px-3 py-2 bg-white border border-orange-300 placeholder-gray-700 text-base focus:outline-none focus:ring-1 focus:ring-orange-400 resize-none min-h-[60px]"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-orange-500 hover:bg-orange-600 text-white  text-2xl font-semibold py-2  rounded-lg transition duration-200 mt-2 shadow-lg"
        >
          Book Now
        </button>
      </form>
    </div>
  );
};

export default ProductBookNow;

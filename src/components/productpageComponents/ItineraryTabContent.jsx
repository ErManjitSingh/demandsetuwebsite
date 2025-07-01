import React from 'react';
import { Hotel } from 'lucide-react';
import { CarTaxiFront } from 'lucide-react';
import { useSelector } from 'react-redux';

import Accordion from './Accordion';

const placeholderCabImage =
  'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=400&q=80';

function capitalizeWords(str) {
  return str ? str.replace(/\b\w/g, c => c.toUpperCase()) : '';
}

// Group stays by hotel and consecutive days (from StaysTabContent)
function groupStaysByHotelAndConsecutiveDays(staysData) {
  if (!staysData || Object.keys(staysData).length === 0) return [];
  // Convert staysData object to array with day info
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
      // Start a new group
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
      included: true, // You can update this if you have info about inclusion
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
  const itineraryData = packageData.package.itineraryDays || [];
  const staysData = packageData.hotels || {};
  const cabs = packageData.cabs || {};
  const selectedHotels = useSelector(state => state.hotel.selectedHotels);
  const selectedRooms = useSelector(state => state.hotel.selectedRooms);
  const selectedMealPlans = useSelector(state => state.hotel.selectedMealPlans);
  const selectedCab = useSelector(state => state.cab.selectedCab);

  // Group stays by hotel and consecutive days
  const hotelGroups = groupStaysByHotelAndConsecutiveDays(staysData);

  // Helper to get hotel group for a day
  const getHotelGroupForDay = dayNum => {
    return hotelGroups.find(group => group.days.includes(dayNum));
  };

  // Helper to get city for a day
  const getCityForDay = dayNum => {
    return itineraryData[dayNum - 1]?.selectedItinerary?.cityName || '';
  };

  // Helper to get first cab from backend
  const getFirstCab = () => {
    const selectedCabs = cabs?.travelPrices?.selectedCabs || {};
    const allCabs = Object.entries(selectedCabs).flatMap(([cabType, cabs]) =>
      cabs.map(cab => ({ ...cab, cabType }))
    );
    return allCabs[0] || null;
  };

  const firstCab = getFirstCab();

  // Map API data to Accordion format
  const items = (itineraryData || []).map(day => {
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
      selectedRooms[normalizedCity][selectedHotel.basicInfo?.propertyName]
    ) {
      selectedRoom = selectedRooms[normalizedCity][selectedHotel.basicInfo?.propertyName];
    }
    if (
      selectedHotel &&
      selectedMealPlans[normalizedCity] &&
      selectedMealPlans[normalizedCity][selectedHotel.basicInfo?.propertyName]
    ) {
      selectedMealPlan = selectedMealPlans[normalizedCity][selectedHotel.basicInfo?.propertyName];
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
    const title = `Day ${day.day}${
      day.selectedItinerary?.itineraryTitle ? ' - ' + day.selectedItinerary.itineraryTitle : ''
    }`;
    const content = (
      <div className="flex flex-col gap-6">
        {/* Cab Card: Only show on Day 1 */}
        {day.day === 1 && cabToShow && (
          <div className="bg-white rounded-xl shadow-lg p-4 border-2 border-orange-100 flex flex-col sm:flex-col md:flex-row gap-4 md:gap-8 w-full min-h-0 overflow-visible">
            <div className="md:w-1/4 w-full flex flex-col items-center justify-center">
              <img
                src={placeholderCabImage}
                alt="Cab"
                className="w-full h-32 md:h-36 object-cover rounded-lg border border-orange-200 mb-2"
              />
              <div className="flex items-center gap-1 mt-1">
                <span className="bg-black/80 text-white text-xs px-2 py-1 rounded flex items-center gap-1">
                  <CarTaxiFront className="w-4 h-4 mr-1" />
                  {cabToShow.cabType}
                </span>
              </div>
            </div>
            <div className="md:w-3/4 w-full flex flex-col justify-center gap-2 min-w-0">
              <div
                className={`px-3 py-1 rounded-full text-lg font-semibold w-fit ${cabTypeColor(
                  cabToShow.cabType
                )}`}
              >
                {cabToShow.cabType}
              </div>
              <span className="font-semibold text-gray-800 text-lg break-words">
                {cabToShow.cabName}
              </span>
              <span className="text-gray-700 text-sm font-medium">{cabToShow.seatingCapacity}</span>
              <span className="text-gray-700 text-sm font-medium capitalize">
                Luggage:{' '}
                {cabToShow.luggage ? (
                  cabToShow.luggage
                ) : (
                  <span className="italic text-gray-400">No luggage info available</span>
                )}
              </span>
              <span className="text-gray-700 text-sm font-medium">
                Price: ₹{cabToShow.prices?.onSeasonPrice || cabToShow.prices?.offSeasonPrice || '-'}
              </span>
            </div>
          </div>
        )}
        {/* Itinerary Description */}
        <div>
          {day.selectedItinerary?.itineraryDescription && (
            <div
              className="mb-2"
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
          <div className="bg-white rounded-xl shadow-lg p-4 border-2 border-orange-100 flex flex-col sm:flex-col md:flex-row gap-4 md:gap-8 w-full min-h-0 overflow-visible">
            <div className="md:w-1/3 w-full flex flex-col items-center">
              <div className="flex w-full justify-between items-center mb-2">
                {hotelToShow.checkIn && hotelToShow.checkOut && (
                  <span className="bg-gray-100 text-gray-700 text-xs font-semibold px-3 py-1 rounded-full">
                    {hotelToShow.checkIn} - {hotelToShow.checkOut}
                  </span>
                )}
              </div>
              <img
                src={hotelToShow.images?.[0]}
                alt={capitalizeWords(hotelToShow.hotelName)}
                className="w-full h-32 md:h-36 object-cover rounded-lg border border-orange-200 mb-2"
              />
              <div className="flex items-center gap-1 mt-1">
                <span className="bg-black/80 text-white text-xs px-2 py-1 rounded flex items-center gap-1">
                  <span className="mr-1">★</span>
                  {hotelToShow.rating || 'N/A'}
                </span>
              </div>
              <div className="text-base font-semibold text-center mt-2">
                {capitalizeWords(hotelToShow.hotelName)}
              </div>
            </div>
            <div className="md:w-2/3 w-full flex flex-col justify-center gap-2 min-w-0">
              <div className="flex items-center gap-2 mb-2">
                <Hotel className="text-orange-500 w-5 h-5" />
                <span className="text-lg font-semibold text-gray-800">
                  {capitalizeWords(hotelToShow.propertyName)}
                </span>
              </div>
              <div className="flex flex-wrap gap-2 mb-2">
                {hotelToShow.checkIn && (
                  <span className="text-sm text-gray-600">Check In: {hotelToShow.checkIn}</span>
                )}
                {hotelToShow.days?.length > 0 && (
                  <span className="text-sm text-gray-600">{hotelToShow.days.length}N</span>
                )}
                {hotelToShow.checkOut && (
                  <span className="text-sm text-gray-600">Check Out: {hotelToShow.checkOut}</span>
                )}
              </div>

              {/* Meal Plan */}
              {(hotelToShow.selectedMealPlan || hotelToShow.stays?.length > 0) && (
                <div className="flex flex-row flex-wrap items-center gap-2 bg-green-50 border border-green-200 rounded px-3 py-2 mb-2">
                  <span className="font-semibold text-gray-700">Meal Plan:</span>
                  <span className="text-green-500 font-semibold">
                    {hotelToShow.selectedMealPlan
                      ? hotelToShow.selectedMealPlan
                      : [...new Set(hotelToShow.stays.map(s => s.meal).filter(Boolean))].join(', ')}
                  </span>
                  <span className="text-green-500 font-semibold flex items-center gap-1">
                    <svg
                      className="w-4 h-4 inline-block"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    Included
                  </span>
                </div>
              )}

              {/* Room Type */}
              {(hotelToShow.selectedRoom || hotelToShow.stays?.length > 0) && (
                <div className="flex items-center gap-2 bg-gray-100 border border-gray-200 rounded px-3 py-2 mb-2">
                  <span className="font-semibold text-gray-700">Room Type:</span>
                  <span className="text-gray-800 font-semibold break-words">
                    {hotelToShow.selectedRoom
                      ? capitalizeWords(hotelToShow.selectedRoom.roomName)
                      : [...new Set(hotelToShow.stays.map(s => s.roomName).filter(Boolean))]
                          .map(capitalizeWords)
                          .join(', ')}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
    return { title, content };
  });

  return (
    <div className="w-full my-6 p-6 bg-gray-50 rounded-lg">
      <h2 className="text-3xl font-bold text-orange-500 mb-4">Itinerary</h2>
      <Accordion items={items} />
    </div>
  );
};

export default ItineraryTabContent;

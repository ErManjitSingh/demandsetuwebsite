import React, { useState } from 'react';
import { Hotel } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedHotel } from '../../store/hotelSlice';

import ChangeHotelModal from './ChangeHotelModal';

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

// Utility to capitalize each word
function capitalizeWords(str) {
  return str.replace(/\b\w/g, c => c.toUpperCase());
}

// Accept stayCities as a prop (from itineraryDays)
const StaysTabContent = ({ staysData, stayCities }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalCity, setModalCity] = useState('');
  const dispatch = useDispatch();
  const selectedHotels = useSelector(state => state.hotel.selectedHotels);
  const selectedRooms = useSelector(state => state.hotel.selectedRooms);
  const selectedMealPlans = useSelector(state => state.hotel.selectedMealPlans);

  const groups = groupStaysByHotelAndConsecutiveDays(staysData);

  const handleOpenModal = city => {
    setModalCity(city);
    setModalOpen(true);
  };
  const handleCloseModal = () => setModalOpen(false);
  const handleHotelSelect = hotel => {
    if (modalCity) {
      dispatch(setSelectedHotel({ city: modalCity, hotel }));
    }
    setModalOpen(false);
  };

  return (
    <div className="w-full my-6 p-6 bg-gray-50 rounded-lg">
      <h2 className="text-3xl font-bold text-orange-500 mb-4">Stays</h2>
      <div className="flex flex-col gap-8">
        {groups.map((group, idx) => {
          // Get the city for this group from stayCities (itineraryDays)
          const city = (stayCities && stayCities[group.days[0]]?.selectedItinerary?.cityName) || '';
          const normalizedCity = city.toLowerCase().trim();
          // Use selected hotel from Redux if available
          const selectedHotel =
            city && selectedHotels[normalizedCity] ? selectedHotels[normalizedCity] : null;
          const hotelToShow = selectedHotel || group;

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
            selectedMealPlan =
              selectedMealPlans[normalizedCity][selectedHotel.basicInfo?.propertyName];
          }

          // Room and meal display logic
          let uniqueRoomNames = [];
          let uniqueMeals = [];
          if (selectedRoom) {
            uniqueRoomNames = [capitalizeWords(selectedRoom.roomName)];
            uniqueMeals = [selectedMealPlan || selectedRoom.mealOption || selectedRoom.meal || ''];
          } else {
            uniqueRoomNames = [...new Set(group.stays.map(s => s.roomName).filter(Boolean))].map(
              capitalizeWords
            );
            uniqueMeals = [...new Set(group.stays.map(s => s.meal).filter(Boolean))];
          }

          const startDay = group.days[0] + 1;
          const endDay = group.days[group.days.length - 1] + 1;
          const dayLabel =
            group.days.length === 1 ? `DAY ${startDay}` : `DAY ${startDay} - ${endDay}`;

          return (
            <div
              key={idx}
              className="bg-white rounded-xl shadow-lg p-4 border-2 border-orange-100 flex flex-col md:flex-row gap-4 md:gap-8"
            >
              {/* Left: Image and badge */}
              <div className="md:w-1/3 w-full flex flex-col items-center">
                <div className="flex w-full justify-between items-center mb-2">
                  <span className="bg-orange-500 text-white text-base font-bold px-4 py-1 rounded-full">
                    {dayLabel}
                  </span>
                  {/* Optionally, add date range if available */}
                  {hotelToShow.checkIn && hotelToShow.checkOut && (
                    <span className="bg-gray-100 text-gray-700 text-xs font-semibold px-3 py-1 rounded-full">
                      {hotelToShow.checkIn} - {hotelToShow.checkOut}
                    </span>
                  )}
                </div>
                <img
                  src={hotelToShow.images?.[0] || hotelToShow.photosAndVideos?.images?.[0]}
                  alt={capitalizeWords(
                    hotelToShow.hotelName || hotelToShow.basicInfo?.propertyName
                  )}
                  className="w-full h-40 md:h-44 object-cover rounded-lg border border-orange-200 mb-2"
                />
                <div className="flex items-center gap-1 mt-1">
                  <span className="bg-black/80 text-white text-xs px-2 py-1 rounded flex items-center gap-1">
                    <span className="mr-1">★</span>
                    {hotelToShow.rating || hotelToShow.basicInfo?.hotelStarRating || 'N/A'}
                  </span>
                </div>
                <div className="text-base font-semibold text-center mt-2">
                  {capitalizeWords(hotelToShow.hotelName || hotelToShow.basicInfo?.propertyName)}
                </div>
              </div>
              {/* Right: Details */}
              <div className="md:w-2/3 w-full flex flex-col justify-center gap-2">
                <div className="flex items-center gap-2 mb-2">
                  <Hotel className="text-orange-500 w-5 h-5" />
                  <span className="text-lg font-semibold text-gray-800">
                    {capitalizeWords(
                      hotelToShow.propertyName || hotelToShow.basicInfo?.propertyName
                    )}
                  </span>
                </div>
                {/* Check-in/out, nights, etc. */}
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
                {uniqueMeals.length > 0 && (
                  <div className="flex flex-row flex-wrap items-center gap-2 bg-green-50 border border-green-200 rounded px-3 py-2 mb-2">
                    <span className="font-semibold text-gray-700">Meal Plan:</span>
                    <span className="text-green-500 font-semibold">{uniqueMeals.join(', ')}</span>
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
                {uniqueRoomNames.length > 0 && (
                  <div className="flex items-center gap-2 bg-gray-100 border border-gray-200 rounded px-3 py-2 mb-2">
                    <span className="font-semibold text-gray-700">Room Type:</span>
                    <span className="text-gray-800 font-semibold">
                      {uniqueRoomNames.join(', ')}
                    </span>
                  </div>
                )}
                {/* Change hotel/room buttons */}
                <div className="flex gap-2 mt-2">
                  <button
                    className="bg-orange-500  text-white font-semibold px-3 py-1 rounded hover:bg-orange-600 transition"
                    onClick={() => handleOpenModal(city)}
                  >
                    CHANGE HOTEL
                  </button>
                  <button className="bg-gray-50 text-orange-500 font-semibold px-3 py-1 rounded hover:bg-orange-200 transition">
                    CHANGE ROOM
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <ChangeHotelModal
        open={modalOpen}
        onClose={handleCloseModal}
        city={modalCity}
        onHotelSelect={handleHotelSelect}
      />
    </div>
  );
};

export default StaysTabContent;

import React, { useEffect, useState } from 'react';
import Modal from '../Modal';
import { Hotel } from 'lucide-react';
import { fetchHotelByCity } from '../../services/apiPackages';
import Loader from '../Loader';
import { toast } from 'react-hot-toast';
import { useSelector, useDispatch } from 'react-redux';
import { setSelectedRoom, setSelectedMealPlan } from '../../store/hotelSlice';

// Utility to capitalize each word
function capitalizeWords(str) {
  return str.replace(/\b\w/g, c => c.toUpperCase());
}

const ChangeHotelModal = ({ open, onClose, city, onHotelSelect }) => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(false);
  const selectedDate =
    useSelector(state => state.hotel.selectedDate) || new Date().toISOString().split('T')[0];
  const selectedRooms = useSelector(state => state.hotel.selectedRooms) || {};
  const selectedMealPlans = useSelector(state => state.hotel.selectedMealPlans) || {};
  const dispatch = useDispatch();
  const normalizedCity = city ? city.toLowerCase().trim() : '';

  console.log('selectedDate', selectedDate);

  // Helper to get price for a room, meal plan, and date
  function getRoomPrice(hotel, roomName, mealPlan, date, baseRate) {
    const b2c = hotel.inventory?.b2c || {};
    const roomInventory = b2c[roomName];
    if (!roomInventory) return { price: baseRate ? `₹${baseRate}` : 'N/A', isBase: true };
    const rates = roomInventory.rates?.[mealPlan];
    if (!rates) return { price: baseRate ? `₹${baseRate}` : 'N/A', isBase: true };
    // Find the rate for the date
    const rateObj =
      rates['1']?.find(r => r.date && r.date.startsWith(date)) ||
      rates['2']?.find(r => r.date && r.date.startsWith(date)) ||
      rates['3']?.find(r => r.date && r.date.startsWith(date));
    if (!rateObj || rateObj.value == null)
      return { price: baseRate ? `₹${baseRate}` : 'N/A', isBase: true };
    return { price: `₹${rateObj.value}`, isBase: false };
  }

  console.log('hotels', hotels);
  console.log('city', city);

  // Reset selection in Redux when modal opens or city changes
  useEffect(() => {
    // No need to dispatch null values on modal open
  }, [open, city, dispatch]);

  useEffect(() => {
    if (open && city) {
      setLoading(true);
      fetchHotelByCity(city)
        .then(data => {
          setHotels(data.data || []);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [open, city]);

  return (
    <Modal open={open} onClose={onClose} title={`Select a Hotel in ${capitalizeWords(city)}`}>
      {loading ? (
        <div className="text-center py-8">
          <Loader />
        </div>
      ) : (
        <div className="flex-1  min-h-0 overflow-y-auto flex flex-col gap-6">
          {hotels.length > 0 ? (
            hotels.map((hotel, idx) => {
              const hotelId = hotel.basicInfo?.propertyName;
              return (
                <div
                  key={idx}
                  className={`bg-white rounded-xl shadow-lg p-4 border-2 flex flex-col md:flex-row gap-4 md:gap-8 w-full text-left hover:border-orange-400 transition focus:outline-none border-orange-100`}
                >
                  {/* Left: Image and badge */}
                  <div className="md:w-[30%] w-full flex flex-col items-center ">
                    <img
                      src={hotel.photosAndVideos?.images?.[0]}
                      alt={capitalizeWords(hotel.basicInfo?.propertyName)}
                      className="w-full h-40 md:h-44 object-cover rounded-lg border border-orange-200 mb-2"
                    />
                    <div className="flex items-center gap-1 mt-1">
                      <span className="bg-black/80 text-white text-xs px-2 py-1 rounded flex items-center gap-1">
                        <span className="mr-1">★</span>
                        {hotel.basicInfo?.hotelStarRating || 'N/A'}
                      </span>
                    </div>
                    <div className="text-base font-semibold text-center mt-2">
                      {capitalizeWords(hotel.basicInfo?.propertyName)}
                    </div>
                  </div>
                  {/* Right: Details */}
                  <div className="md:w-[70%] w-full flex flex-col justify-center gap-2 ">
                    <div className="flex items-center gap-2 mb-2">
                      <Hotel className="text-orange-500 w-5 h-5" />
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
                      <div className="mt-4 flex flex-col gap-4  ">
                        <div className="font-semibold text-orange-500 mb-1 ">Rooms & Prices</div>
                        {hotel.rooms.data.map((room, rIdx) => {
                          const isRoomSelected =
                            selectedRooms[normalizedCity]?.[hotelId]?.roomName === room.roomName;
                          return (
                            <div
                              key={rIdx}
                              className={`bg-gray-50 border rounded-lg p-3 flex flex-col md:flex-row gap-4 md:gap-0 cursor-pointer transition  ${
                                isRoomSelected
                                  ? 'border-orange-500 ring-2 ring-orange-300'
                                  : 'border-orange-100'
                              }`}
                              onClick={() => {
                                dispatch(setSelectedRoom({ city: normalizedCity, hotelId, room }));
                                dispatch(
                                  setSelectedMealPlan({
                                    city: normalizedCity,
                                    hotelId,
                                    mealPlan: null,
                                  })
                                );
                              }}
                            >
                              {/* Room Image or Placeholder */}
                              {room.imageUrl ? (
                                <div className="w-full md:w-1/4 flex-shrink-0 flex items-center justify-center mb-2 md:mb-0 pr-0 md:pr-4">
                                  <img
                                    src={room.imageUrl}
                                    alt={capitalizeWords(room.roomName)}
                                    className="w-full h-24 object-cover rounded border border-orange-200"
                                    style={{ maxWidth: '8rem' }}
                                  />
                                </div>
                              ) : (
                                <div className="w-full md:w-1/4 flex-shrink-0 flex items-center justify-center mb-2 md:mb-0 pr-0 md:pr-4">
                                  <div
                                    className="w-full h-24 rounded border border-orange-200 bg-gray-200"
                                    style={{ maxWidth: '8rem' }}
                                  />
                                </div>
                              )}
                              <div className="flex-1 flex flex-col gap-1 min-w-0 md:w-1/2">
                                <div className="font-semibold text-gray-800 truncate">
                                  {capitalizeWords(room.roomName)}
                                </div>
                                <div className="text-sm text-gray-600 truncate">
                                  {room.roomDescription}
                                </div>
                                <div className="text-xs text-gray-500">
                                  Meal: {room.mealOption || '-'}
                                </div>
                              </div>
                              <div className="flex-1 flex flex-col gap-2 items-end w-full">
                                {(() => {
                                  const mealPlans = ['EP', 'CP', 'MAP', 'AP'];
                                  const mealPlanOptions = mealPlans.map(plan => {
                                    const { price, isBase } = getRoomPrice(
                                      hotel,
                                      room.roomName,
                                      plan,
                                      selectedDate,
                                      room.baseRate
                                    );
                                    return { plan, price, isBase };
                                  });
                                  const hasAnyMeal = mealPlanOptions.some(
                                    opt => opt.price !== 'N/A'
                                  );
                                  if (!hasAnyMeal) {
                                    return (
                                      <div className="text-sm text-gray-400 italic">
                                        No meals available
                                      </div>
                                    );
                                  }
                                  return (
                                    <div className="flex flex-col gap-2 items-end w-full">
                                      {mealPlanOptions.map(({ plan, price, isBase }) => {
                                        const isSelected =
                                          isRoomSelected &&
                                          selectedMealPlans[normalizedCity]?.[hotelId] === plan;
                                        return (
                                          <div
                                            key={plan}
                                            className={`flex justify-between items-center w-full bg-white border rounded px-2 py-2 md:px-3 md:py-2 cursor-pointer transition ${
                                              isSelected
                                                ? 'border-orange-500 ring-2 ring-orange-300'
                                                : 'border-gray-200'
                                            }`}
                                            style={{ minHeight: '36px' }}
                                            onClick={e => {
                                              e.stopPropagation();
                                              dispatch(
                                                setSelectedRoom({
                                                  city: normalizedCity,
                                                  hotelId,
                                                  room,
                                                })
                                              );
                                              dispatch(
                                                setSelectedMealPlan({
                                                  city: normalizedCity,
                                                  hotelId,
                                                  mealPlan: plan,
                                                })
                                              );
                                            }}
                                          >
                                            <span className="text-xs md:text-sm font-semibold text-gray-700">
                                              {plan}
                                            </span>
                                            <span className="text-base md:text-lg font-bold text-orange-600 text-right">
                                              {price}
                                            </span>
                                            <span className="text-base md:text-lg font-bold text-orange-600 text-right">
                                              {isBase && price !== 'N/A' && (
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
                      className="mt-4 bg-orange-500 text-white font-semibold px-4 py-2 rounded hover:bg-orange-600 transition self-start disabled:opacity-50"
                      disabled={
                        !selectedRooms[normalizedCity]?.[hotelId] ||
                        !selectedMealPlans[normalizedCity]?.[hotelId]
                      }
                      onClick={() => {
                        if (
                          selectedRooms[normalizedCity]?.[hotelId] &&
                          selectedMealPlans[normalizedCity]?.[hotelId]
                        ) {
                          const selectedRoom = selectedRooms[normalizedCity][hotelId];
                          const selectedMealPlan = selectedMealPlans[normalizedCity][hotelId];
                          const { price, isBase } = getRoomPrice(
                            hotel,
                            selectedRoom.roomName,
                            selectedMealPlan,
                            selectedDate,
                            selectedRoom.baseRate
                          );
                          // Store the price as a number (remove currency symbol if present)
                          const numericPrice =
                            typeof price === 'string'
                              ? Number(price.replace(/[^\d.]/g, ''))
                              : price;
                          // Store the price in the selectedRoom object in Redux
                          dispatch(
                            setSelectedRoom({
                              city: normalizedCity,
                              hotelId,
                              room: { ...selectedRoom, price: numericPrice },
                            })
                          );
                          toast.success('Hotel, room, and meal plan selected!');
                          onHotelSelect({
                            ...hotel,
                            selectedRoom: { ...selectedRoom, price: numericPrice },
                            selectedMealPlan,
                            selectedPrice: price,
                            isBaseRate: isBase,
                          });
                        }
                      }}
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
      )}
    </Modal>
  );
};

export default ChangeHotelModal;

import React, { useEffect, useState } from 'react';
import { Hotel } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useSelector, useDispatch } from 'react-redux';
import { setSelectedRoom, setSelectedMealPlan, setSelectedHotel } from '../../store/hotelSlice';
import { fetchHotelByCity } from '../../services/apiPackages';
import { extractRoomPrice, getAvailableMealPlans, getAvailableRooms } from '../../utils/priceExtractor';

import Loader from '../Loader';
import Modal from '../Modal';

// Utility to capitalize each word
function capitalizeWords(str) {
  return str.replace(/\b\w/g, c => c.toUpperCase());
}

const ChangeHotelModal = ({ open, onClose, city, onHotelSelect }) => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(false);
  const selectedDate =
    useSelector(state => state.hotel.selectedDate) || new Date().toISOString().split('T')[0];
  const dispatch = useDispatch();
  const [localSelectedHotelId, setLocalSelectedHotelId] = useState(null);
  const [localSelectedRoom, setLocalSelectedRoom] = useState(null);
  const [localSelectedMealPlan, setLocalSelectedMealPlan] = useState(null);

  console.log('selectedDate', selectedDate);

  // Use the comprehensive price extraction utility instead of the old function
  // The extractRoomPrice function handles all possible data structures

  console.log('hotels', hotels);
  console.log('city', city);

  // Reset selection in Redux when modal opens or city changes
  useEffect(() => {
    if (!open) {
      setLocalSelectedHotelId(null);
      setLocalSelectedRoom(null);
      setLocalSelectedMealPlan(null);
    }
  }, [open]);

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

  const handleRoomClick = (hotelId, room) => {
    setLocalSelectedHotelId(hotelId);
    setLocalSelectedRoom(room);
    setLocalSelectedMealPlan(null);
  };

  const handleMealPlanClick = plan => {
    setLocalSelectedMealPlan(plan);
  };

  const handleSelect = hotel => {
    if (!localSelectedHotelId || !localSelectedRoom || !localSelectedMealPlan) return;
    dispatch(setSelectedHotel({ city, hotel }));
    dispatch(setSelectedRoom({ city, hotelId: hotel._id, room: localSelectedRoom }));
    dispatch(setSelectedMealPlan({ city, hotelId: hotel._id, mealPlan: localSelectedMealPlan }));
    toast.success('Hotel, room, and meal plan selected!');
    onHotelSelect && onHotelSelect(hotel);
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={`Select a Hotel in ${capitalizeWords(city)}`}>
      {loading ? (
        <div className="py-8 text-center">
          <Loader />
        </div>
      ) : (
        <div className="flex  min-h-0 flex-1 flex-col gap-6 overflow-y-auto">
          {hotels.length > 0 ? (
            hotels.map((hotel, idx) => {
              const hotelId = hotel._id || hotel.id; // Use proper hotel ID instead of propertyName
              return (
                <div
                  key={hotelId} // Use hotelId instead of idx to prevent duplicates
                  className={`flex w-full flex-col gap-4 rounded-xl border-2 border-orange-100 bg-white p-4 text-left shadow-lg transition hover:border-orange-400 focus:outline-none md:flex-row md:gap-8`}
                >
                  {/* Left: Image and badge */}
                  <div className="flex w-full flex-col items-center md:w-[30%] ">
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
                  <div className="flex w-full flex-col justify-center gap-2 md:w-[70%] ">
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
                      <div className="mt-4 flex flex-col gap-4  ">
                        <div className="mb-1 font-semibold text-orange-500 ">Rooms & Prices</div>
                        {hotel.rooms.data.map((room, rIdx) => {
                          const hotelId = hotel._id;
                          const isRoomSelected =
                            localSelectedHotelId === hotelId &&
                            localSelectedRoom?.roomName === room.roomName;
                          return (
                            <div
                              key={rIdx}
                              className={`flex cursor-pointer flex-col gap-4 rounded-lg border bg-gray-50 p-3 transition md:flex-row md:gap-0  ${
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
                      onClick={() => handleSelect(hotel)}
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

import React, { useEffect, useState } from 'react';
import Modal from '../Modal';
import { Hotel } from 'lucide-react';
import { fetchHotelByCity } from '../../services/apiPackages';
import Loader from '../Loader';
import { toast } from 'react-hot-toast';

// Utility to capitalize each word
function capitalizeWords(str) {
  return str.replace(/\b\w/g, c => c.toUpperCase());
}

const ChangeHotelModal = ({ open, onClose, city, onHotelSelect }) => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(false);

  console.log('hotels', hotels);
  console.log('city', city);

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
        <div className="flex-1 min-h-0 overflow-y-auto flex flex-col gap-6">
          {hotels.length > 0 ? (
            hotels.map((hotel, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl shadow-lg p-4 border-2 border-orange-100 flex flex-col md:flex-row   gap-4 md:gap-8 w-full text-left hover:border-orange-400 transition  focus:outline-none"
              >
                {/* Left: Image and badge */}
                <div className="md:w-1/3 w-full flex flex-col items-center ">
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
                <div className="md:w-2/3 w-full flex flex-col justify-center gap-2 ">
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
                  <button
                    className="mt-4 bg-orange-500 text-white font-semibold px-4 py-2 rounded hover:bg-orange-600 transition self-start"
                    onClick={() => {
                      toast.success('Hotel selected!');
                      onHotelSelect(hotel);
                    }}
                  >
                    Select
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-gray-500">No hotels found for this city.</div>
          )}
        </div>
      )}
    </Modal>
  );
};

export default ChangeHotelModal;

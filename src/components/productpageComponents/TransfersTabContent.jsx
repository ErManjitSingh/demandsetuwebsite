import React, { useEffect } from 'react';
import { CarTaxiFront } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { setSelectedCab } from '../../store/cabSlice';

const placeholderCabImage =
  'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=400&q=80'; // Unsplash car image

const TransfersTabContent = ({ transferData, transportCost }) => {
  const selectedCab = useSelector(state => state.cab.selectedCab);
  const selectedDate = useSelector(state => state.cab.selectedDate);
  const dispatch = useDispatch();

  // Extract travelPrices if present
  const travelPrices = transferData?.travelPrices;
  const selectedCabs = travelPrices?.selectedCabs || {};

  // Flatten all cabs into a single array with cabType
  const allCabs = Object.entries(selectedCabs).flatMap(([cabType, cabs]) =>
    cabs.map(cab => ({ ...cab, cabType }))
  );

  // On mount, select the first cab by default if none is selected
  useEffect(() => {
    if (!selectedCab && allCabs.length > 0) {
      const date = selectedDate || new Date().toISOString().split('T')[0];
      let matchingCab = allCabs.find(cab => {
        const isOnSeason = cab.seasonDates?.onSeason?.includes(date);
        const isOffSeason = cab.seasonDates?.offSeason?.includes(date);
        if (isOnSeason && String(cab.prices?.onSeasonPrice) === String(transportCost)) return true;
        if (isOffSeason && String(cab.prices?.offSeasonPrice) === String(transportCost))
          return true;

        return false;
      });

      if (!matchingCab) {
        matchingCab = allCabs[0];
      }
      dispatch(setSelectedCab({ cab: matchingCab, date }));
    }
  }, [selectedCab, allCabs, dispatch, transportCost, selectedDate]);

  // Helper to get cab type icon color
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

  // Utility to capitalize each word
  function capitalizeWords(str) {
    return str ? str.replace(/\b\w/g, c => c.toUpperCase()) : '';
  }

  // Keep cabs in their original order
  const sortedCabs = allCabs;

  return (
    <div className="w-full my-6 p-6 bg-gray-50 rounded-lg">
      <h2 className="text-3xl font-bold text-orange-500 mb-4">Transfers </h2>
      {sortedCabs.length === 0 ? (
        <div className="text-gray-500">No cabs available.</div>
      ) : (
        <div className="flex flex-col gap-8">
          {sortedCabs.map((cab, idx) => {
            const isSelected = selectedCab && cab.cabId === selectedCab.cabId;
            return (
              <div
                key={cab.cabId || idx}
                className={`bg-white rounded-xl shadow-lg p-4 border-2 flex flex-col md:flex-row gap-4 md:gap-8 ${
                  isSelected ? 'border-orange-500 ring-2 ring-orange-300' : 'border-orange-100'
                }`}
              >
                {/* Left: Cab image or icon */}
                <div className="md:w-1/4 w-full flex flex-col items-center justify-center">
                  <img
                    src={placeholderCabImage}
                    alt="Cab"
                    className="w-full h-40 md:h-44 object-cover rounded-lg border border-orange-200 mb-2"
                  />
                  <div className="flex items-center gap-1 mt-1">
                    <span className="bg-black/80 text-white text-xs px-2 py-1 rounded flex items-center gap-1">
                      <CarTaxiFront className="w-4 h-4 mr-1" />
                      {cab.cabType}
                    </span>
                  </div>
                </div>
                {/* Center: Cab Info */}
                <div className="md:w-2/4 w-full flex flex-col justify-center gap-2">
                  <div
                    className={`px-3 py-1 rounded-full text-lg font-semibold w-fit ${cabTypeColor(
                      cab.cabType
                    )}`}
                  >
                    {cab.cabType}
                  </div>
                  <span className="font-semibold text-gray-800 text-lg">{cab.cabName}</span>
                  <span className="text-gray-700 text-sm font-medium">{cab.seatingCapacity}</span>
                  <span className="text-gray-700 text-sm font-medium capitalize">
                    Luggage:{' '}
                    {cab.luggage ? (
                      <>{cab.luggage}</>
                    ) : (
                      <span className="italic text-gray-400">No luggage info available</span>
                    )}
                  </span>
                  <span className="text-gray-700 text-sm font-medium">
                    {(() => {
                      const date = selectedDate || new Date().toISOString().split('T')[0];
                      const isOnSeason = cab.seasonDates?.onSeason?.includes(date);
                      const isOffSeason = cab.seasonDates?.offSeason?.includes(date);

                      if (isOnSeason && cab.prices?.onSeasonPrice)
                        return `Price: ₹${cab.prices.onSeasonPrice}`;
                      if (isOffSeason && cab.prices?.offSeasonPrice)
                        return `Price: ₹${cab.prices.offSeasonPrice}`;

                      // Fallback: show any available price
                      if (cab.prices?.onSeasonPrice) return `Price: ₹${cab.prices.onSeasonPrice}`;
                      if (cab.prices?.offSeasonPrice) return `Price: ₹${cab.prices.offSeasonPrice}`;

                      return 'Price: -';
                    })()}
                  </span>
                </div>
                {/* Right: Select Button */}
                <div className="md:w-1/4 w-full flex items-center justify-center md:justify-end mt-4 md:mt-0">
                  <button
                    className={`font-semibold px-6 py-2 rounded-lg shadow transition-all duration-200 w-full md:w-auto ${
                      isSelected
                        ? 'bg-orange-600 text-white cursor-default'
                        : 'bg-orange-500 hover:bg-orange-600 text-white'
                    }`}
                    onClick={() => {
                      if (!isSelected) {
                        const date = selectedDate || new Date().toISOString().split('T')[0];
                        dispatch(setSelectedCab({ cab, date }));
                      }
                    }}
                    disabled={isSelected}
                  >
                    {isSelected ? 'Selected' : 'Select'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default TransfersTabContent;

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
      // Always select the first cab
      const firstCab = allCabs[0];
      dispatch(setSelectedCab({ cab: firstCab, date }));
    }
  }, [selectedCab, allCabs, dispatch, selectedDate]);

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
    <div className="my-6 w-full rounded-lg bg-gray-50 p-6">
      <h2 className="mb-4 text-3xl font-bold text-orange-500">Transfers </h2>
      {sortedCabs.length === 0 ? (
        <div className="text-gray-500">No cabs available.</div>
      ) : (
        <div className="flex flex-col gap-8">
          {sortedCabs.map((cab, idx) => {
            const isSelected = selectedCab && cab.cabId === selectedCab.cabId;
            
            // Calculate price adjustment based on current selection
            let priceAdjustment = 0;
            if (selectedCab && selectedCab.cabId !== cab.cabId) {
              const currentPrice = Number(selectedCab.prices?.onSeasonPrice || selectedCab.prices?.offSeasonPrice || 0);
              const newPrice = Number(cab.prices?.onSeasonPrice || cab.prices?.offSeasonPrice || 0);
              priceAdjustment = newPrice - currentPrice;
            }
            return (
              <div
                key={cab.cabId || idx}
                className={`flex flex-col gap-4 rounded-xl border-2 bg-white p-4 shadow-lg md:flex-row md:gap-8 ${
                  isSelected ? 'border-orange-500 ring-2 ring-orange-300' : 'border-orange-100'
                }`}
              >
                {/* Left: Cab image or icon */}
                <div className="flex w-full flex-col items-center justify-center md:w-1/4">
                  <img
                    src={placeholderCabImage}
                    alt="Cab"
                    className="mb-2 h-40 w-full rounded-lg border border-orange-200 object-cover md:h-44"
                  />
                  <div className="mt-1 flex items-center gap-1">
                    <span className="flex items-center gap-1 rounded bg-black/80 px-2 py-1 text-xs text-white">
                      <CarTaxiFront className="mr-1 h-4 w-4" />
                      {cab.cabType}
                    </span>
                  </div>
                </div>
                {/* Center: Cab Info */}
                <div className="flex w-full flex-col justify-center gap-2 md:w-2/4">
                  <div
                    className={`w-fit rounded-full px-3 py-1 text-lg font-semibold ${cabTypeColor(
                      cab.cabType
                    )}`}
                  >
                    {cab.cabType}
                  </div>
                  <span className="text-lg font-semibold text-gray-800">{cab.cabName}</span>
                  <span className="text-sm font-medium text-gray-700">{cab.seatingCapacity}</span>
                  <span className="text-sm font-medium capitalize text-gray-700">
                    Luggage:{' '}
                    {cab.luggage ? (
                      <>{cab.luggage}</>
                    ) : (
                      <span className="italic text-gray-400">No luggage info available</span>
                    )}
                  </span>
                  <span className="text-sm font-medium text-gray-700">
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
                  {priceAdjustment !== 0 && (
                    <span className={`text-sm font-medium ${priceAdjustment > 0 ? 'text-red-600' : 'text-green-600'}`}>
                      {priceAdjustment > 0 ? '+' : ''}₹{priceAdjustment.toLocaleString()}
                    </span>
                  )}
                </div>
                {/* Right: Select Button */}
                <div className="mt-4 flex w-full items-center justify-center md:mt-0 md:w-1/4 md:justify-end">
                  <button
                    className={`w-full rounded-lg px-6 py-2 font-semibold shadow transition-all duration-200 md:w-auto ${
                      isSelected
                        ? 'cursor-default bg-orange-600 text-white'
                        : 'bg-orange-500 text-white hover:bg-orange-600'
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

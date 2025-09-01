import React from 'react';
import { Car, Users, Package, CheckCircle } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedCab } from '../../store/cabSlice';

const CabSelection = ({ packageData, onCabChange }) => {
  const dispatch = useDispatch();
  const selectedCab = useSelector(state => state.cab.selectedCab);
  const selectedDate = useSelector(state => state.cab.selectedDate);

  // Get all available cabs from package data
  const getAvailableCabs = () => {
    const cabs = packageData?.cabs?.travelPrices?.selectedCabs || {};
    const allCabs = [];
    
    Object.entries(cabs).forEach(([cabType, cabArray]) => {
      if (Array.isArray(cabArray)) {
        cabArray.forEach(cab => {
          allCabs.push({
            ...cab,
            cabType,
            displayName: `${cab.vehicleType || cab.cabName || cabType} | ${cab.category || 'Standard'}`
          });
        });
      }
    });
    
    return allCabs;
  };

  const availableCabs = getAvailableCabs();

  // Helper to get cab price based on selected date
  const getCabPrice = (cab, date) => {
    if (!cab || !cab.prices) return 0;
    if (!date) return Number(cab.prices.onSeasonPrice) || 0;
    
    const onSeason = cab.seasonDates?.onSeason || [];
    const offSeason = cab.seasonDates?.offSeason || [];
    
    if (onSeason.includes(date)) return Number(cab.prices.onSeasonPrice) || 0;
    if (offSeason.includes(date)) return Number(cab.prices.offSeasonPrice) || 0;
    
    return Number(cab.prices.onSeasonPrice) || 0;
  };

  const handleCabSelection = (cab) => {
    dispatch(setSelectedCab({ cab, date: selectedDate }));
    if (onCabChange) {
      onCabChange(cab);
    }
  };

  const isSelected = (cab) => {
    return selectedCab && selectedCab.cabId === cab.cabId;
  };

  if (availableCabs.length === 0) {
    return (
      <div className="bg-white rounded-xl p-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Cab Selection</h3>
        <p className="text-gray-500">No cab options available for this package.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl p-6 border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Your Cab</h3>
      <div className="space-y-4">
        {availableCabs.map((cab, index) => {
          const price = getCabPrice(cab, selectedDate);
          const isCurrentlySelected = isSelected(cab);
          
          // Calculate price adjustment based on current selection
          let priceAdjustment = 0;
          if (selectedCab && selectedCab.cabId !== cab.cabId) {
            const currentPrice = getCabPrice(selectedCab, selectedDate);
            priceAdjustment = price - currentPrice;
          }
          
          return (
            <div
              key={`${cab.cabId || index}`}
              className={`border-2 rounded-lg p-4 cursor-pointer transition-all duration-200 ${
                isCurrentlySelected
                  ? 'border-orange-500 bg-orange-50'
                  : 'border-gray-200 hover:border-orange-300 hover:bg-orange-50/30'
              }`}
              onClick={() => handleCabSelection(cab)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  {/* Cab Image/Icon */}
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-orange-200 rounded-lg flex items-center justify-center">
                    <Car className="w-8 h-8 text-orange-600" />
                  </div>
                  
                  {/* Cab Details */}
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 text-lg">
                      {cab.displayName}
                    </h4>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        <span>{cab.capacity || 4} Seater</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Package className="w-4 h-4" />
                        <span>{cab.luggage || 'Standard'} Luggage</span>
                      </div>
                    </div>
                    {priceAdjustment !== 0 && (
                      <div className={`text-sm font-medium mt-1 ${priceAdjustment > 0 ? 'text-red-600' : 'text-green-600'}`}>
                        {priceAdjustment > 0 ? '+' : ''}₹{priceAdjustment.toLocaleString()}
                      </div>
                    )}
                  </div>
                </div>
                
                {/* Price and Selection */}
                <div className="text-right">
                  <div className="text-2xl font-bold text-orange-600">
                    ₹{price.toLocaleString('en-IN')}
                  </div>
                  <div className="text-sm text-gray-500">
                    {cab.cabType} Transfer
                  </div>
                  {isCurrentlySelected && (
                    <div className="mt-2">
                      <span className="inline-flex items-center gap-1 px-3 py-1 bg-orange-500 text-white text-xs font-medium rounded-full">
                        <CheckCircle className="w-3 h-3" />
                        SELECTED
                      </span>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Additional Features */}
              {cab.features && cab.features.length > 0 && (
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="flex flex-wrap gap-2">
                    {cab.features.map((feature, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md"
                      >
                        <CheckCircle className="w-3 h-3 text-green-600" />
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CabSelection;

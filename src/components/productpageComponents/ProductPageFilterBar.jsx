import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { MapPin, Calendar, Users, DollarSign, Edit3 } from "lucide-react";

const ProductPageFilterBar = ({ packageData, searchParams: propSearchParams, variant: variantProp }) => {
  const [searchParams] = useSearchParams();
  
  // Variant handling: allow explicit prop, otherwise infer from presence of propSearchParams
  const variant = variantProp || (propSearchParams ? 'listing' : 'product');
  
  // Get search parameters from URL to maintain flow from homepage
  const urlDate = searchParams.get('date');
  const urlGuests = searchParams.get('guests');
  const urlAdults = searchParams.get('adults');
  const urlChildren = searchParams.get('children');
  const urlTransport = searchParams.get('transport');
  
  // Use prop search params if provided, otherwise use URL params
  const effectiveDate = propSearchParams?.date || urlDate;
  const effectiveGuests = propSearchParams?.guests || urlGuests;
  const effectiveAdults = propSearchParams?.adults || urlAdults;
  const effectiveChildren = propSearchParams?.children || urlChildren;
  const effectiveTransport = propSearchParams?.transport || urlTransport;
  
  // Initialize state with effective parameters or defaults
  const [startDate, setStartDate] = useState(effectiveDate || "2025-08-26");
  const [travelers, setTravelers] = useState({ 
    adults: parseInt(effectiveAdults) || 3, 
    children: parseInt(effectiveChildren) || 0 
  });

  // Update state when effective parameters change
  useEffect(() => {
    if (effectiveDate) setStartDate(effectiveDate);
    if (effectiveAdults) setTravelers(prev => ({ ...prev, adults: parseInt(effectiveAdults) }));
    if (effectiveChildren) setTravelers(prev => ({ ...prev, children: parseInt(effectiveChildren) }));
  }, [effectiveDate, effectiveAdults, effectiveChildren]);

  const handleTravelerChange = (type, value) => {
    const newValue = Math.max(0, value);
    
    // Update local state
    setTravelers(prev => ({
      ...prev,
      [type]: newValue
    }));

    // If we're on a listing page with searchParams, update URL
    if (propSearchParams && window.history.pushState) {
      const newSearchParams = new URLSearchParams(searchParams);
      
      if (type === 'adults') {
        newSearchParams.set('adults', newValue.toString());
        // Update total guests
        const currentChildren = parseInt(newSearchParams.get('children') || '0');
        newSearchParams.set('guests', (newValue + currentChildren).toString());
      } else if (type === 'children') {
        newSearchParams.set('children', newValue.toString());
        // Update total guests
        const currentAdults = parseInt(newSearchParams.get('adults') || '1');
        newSearchParams.set('guests', (currentAdults + newValue).toString());
      }
      
      // Update URL without page reload
      const newUrl = `${window.location.pathname}?${newSearchParams.toString()}`;
      window.history.pushState({}, '', newUrl);
    }
  };

  const handleDateChange = (e) => {
    const newDate = e.target.value;
    setStartDate(newDate);
    
    // If we're on a listing page with searchParams, update URL
    if (propSearchParams && window.history.pushState) {
      const newSearchParams = new URLSearchParams(searchParams);
      newSearchParams.set('date', newDate);
      
      // Update URL without page reload
      const newUrl = `${window.location.pathname}?${newSearchParams.toString()}`;
      window.history.pushState({}, '', newUrl);
    }
  };

  // Calculate total travelers
  const totalTravelers = travelers.adults + travelers.children;
  
  // Get effective total for display (use prop values if available)
  const effectiveTotal = propSearchParams ? 
    (parseInt(effectiveAdults || 0) + parseInt(effectiveChildren || 0)) : 
    totalTravelers;

  // Calculate actual per-person price based on package data and guest count
  const calculatePerPersonPrice = () => {
    if (!packageData) return "₹0";
    
    // Get base package price
    const basePrice = packageData?.finalCosting?.breakdown?.totalCost || 0;
    const transportCost = packageData?.finalCosting?.breakdown?.transportCost || 0;
    
    // Calculate total package cost
    let totalCost = basePrice + transportCost;
    
    // If no guests, return base price
    if (effectiveTotal === 0) return formatINR(totalCost);
    
    // Calculate per-person price based on room allocation
    let perPersonPrice;
    
    if (effectiveTotal <= 2) {
      // 1-2 people: pay full price (twin sharing)
      perPersonPrice = totalCost;
    } else if (effectiveTotal <= 4) {
      // 3-4 people: 2 rooms needed, split cost
      perPersonPrice = Math.ceil(totalCost / 2);
    } else if (effectiveTotal <= 6) {
      // 5-6 people: 3 rooms needed, split cost
      perPersonPrice = Math.ceil(totalCost / 3);
    } else {
      // 7+ people: 4+ rooms needed, split cost
      perPersonPrice = Math.ceil(totalCost / Math.ceil(effectiveTotal / 2));
    }
    
    return formatINR(perPersonPrice);
  };

  // Format INR currency
  const formatINR = (amount) => {
    if (typeof amount !== 'number') return '₹0';
    return '₹' + amount.toLocaleString('en-IN', { maximumFractionDigits: 0 });
  };

  // Format date for display
  const formatDateForDisplay = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', { 
      day: '2-digit', 
      month: '2-digit', 
      year: 'numeric' 
    });
  };

  // Get dynamic price
  const dynamicPrice = calculatePerPersonPrice();

  return (
    <div className={`w-full relative ${variant === 'listing' ? 'pt-0 pb-2' : 'pt-0 pb-4'}`}>
      {/* Modern floating summary bar - Full width */}
      <div className="w-full relative z-10">
        <div className={`${variant === 'listing' ? 'bg-white/95 backdrop-blur-md' : 'bg-white'} rounded-2xl border border-gray-200 shadow-lg p-3 md:p-4 ${variant === 'listing' ? 'mx-4 lg:mx-8' : 'mx-auto max-w-7xl'}`}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 items-center">
            
            {/* STARTS FROM - Compact & Modern */}
            <div className="flex items-center gap-2 group cursor-pointer hover:bg-gradient-to-r hover:from-orange-100/80 hover:to-orange-200/80 p-2 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg">
              <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-orange-500 rounded-lg flex items-center justify-center shadow-lg shadow-orange-200/50">
                <MapPin className="h-4 w-4 text-white" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-orange-600 uppercase tracking-wider font-semibold">Starts From</p>
                <p className="text-sm font-bold text-gray-800 truncate">
                  {packageData?.package?.pickupLocation || "Siliguri"}
                </p>
              </div>
            </div>

            {/* TRAVELLING ON - Interactive Date Picker */}
            <div className="flex items-center gap-2 group cursor-pointer hover:bg-gradient-to-r hover:from-blue-100/80 hover:to-blue-200/80 p-2 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-500 rounded-lg flex items-center justify-center shadow-lg shadow-blue-200/50">
                <Calendar className="h-4 w-4 text-white" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-blue-600 uppercase tracking-wider font-semibold">Travelling On</p>
                <div className="flex items-center gap-2">
                  {propSearchParams ? (
                    // On listing pages, show editable date input
                    <input
                      type="date"
                      value={startDate}
                      onChange={handleDateChange}
                      className="bg-transparent text-sm font-bold border-none outline-none cursor-pointer text-gray-800 min-w-[100px] hover:text-blue-600 transition-colors"
                      aria-label="Select travel date"
                    />
                  ) : (
                    // On product pages, show read-only date with quick change button
                    <>
                      <div className="text-sm font-bold text-gray-800 min-w-[100px]">
                        {formatDateForDisplay(effectiveDate || startDate)}
                      </div>
                      <button 
                        onClick={() => setStartDate("2025-09-15")}
                        className="text-blue-500 hover:text-blue-600 transition-colors p-2 rounded-lg hover:bg-blue-100/50 hover:scale-110"
                        aria-label="Quick date change"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* TRAVELERS - Compact Counter */}
            <div className={`flex items-center gap-2 group p-2 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg ${
              propSearchParams 
                ? 'cursor-default hover:bg-gradient-to-r hover:from-green-100/80 hover:to-green-200/80' 
                : 'cursor-pointer hover:bg-gradient-to-r hover:from-green-100/80 hover:to-green-200/80'
            }`}>
              <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-green-500 rounded-lg flex items-center justify-center shadow-lg shadow-green-200/50">
                <Users className="h-4 w-4 text-white" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-green-600 uppercase tracking-wider font-semibold">Travelers</p>
                <div className="flex items-center gap-2">
                  {/* Adults Counter */}
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleTravelerChange('adults', travelers.adults - 1)}
                      className="w-5 h-5 rounded-full bg-gradient-to-br from-green-100 to-green-200 hover:from-green-200 hover:to-green-300 transition-all duration-200 flex items-center justify-center text-xs text-green-700 hover:text-green-800 focus:outline-none focus:ring-2 focus:ring-green-400 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-110"
                      disabled={travelers.adults <= 1}
                    >
                      -
                    </button>
                    <span className="text-sm font-bold text-gray-800 min-w-[16px] text-center">
                      {propSearchParams ? parseInt(effectiveAdults || 0) : travelers.adults}
                    </span>
                    <button
                      onClick={() => handleTravelerChange('adults', travelers.adults + 1)}
                      className="w-5 h-5 rounded-full bg-gradient-to-br from-green-100 to-green-200 hover:from-green-200 hover:to-green-300 transition-all duration-200 flex items-center justify-center text-xs text-green-700 hover:text-green-800 focus:outline-none focus:ring-2 focus:ring-green-400 hover:scale-110"
                    >
                      +
                    </button>
                  </div>
                  
                  {/* Children Counter */}
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleTravelerChange('children', travelers.children - 1)}
                      className="w-5 h-5 rounded-full bg-gradient-to-br from-green-100 to-green-200 hover:from-green-200 hover:to-green-300 transition-all duration-200 flex items-center justify-center text-xs text-green-700 hover:text-green-800 focus:outline-none focus:ring-2 focus:ring-green-400 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-110"
                      disabled={travelers.children <= 0}
                    >
                      -
                    </button>
                    <span className="text-sm font-bold text-gray-800 min-w-[16px] text-center">
                      {propSearchParams ? parseInt(effectiveChildren || 0) : travelers.children}
                    </span>
                    <button
                      onClick={() => handleTravelerChange('children', travelers.children + 1)}
                      className="w-5 h-5 rounded-full bg-gradient-to-br from-green-100 to-green-200 hover:from-green-200 hover:to-green-300 transition-all duration-200 flex items-center justify-center text-xs text-green-700 hover:text-green-800 focus:outline-none focus:ring-2 focus:ring-green-400 hover:scale-110"
                    >
                      +
                    </button>
                  </div>
                </div>
                <p className="text-xs text-orange-600 font-medium mt-1">
                  Total: {effectiveTotal}
                </p>
              </div>
            </div>

            {/* PRICE - Dynamic & Compact */}
            <div className="flex items-center gap-2 group cursor-pointer hover:bg-gradient-to-r hover:from-emerald-100/80 hover:to-emerald-200/80 p-2 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-emerald-500 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-200/50">
                <DollarSign className="h-4 w-4 text-white" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-emerald-600 uppercase tracking-wider font-semibold">Price</p>
                <p className="text-sm font-bold text-gray-900">
                  {dynamicPrice} <span className="text-xs text-gray-500 font-normal">per person</span>
                </p>
                <p className="text-xs text-emerald-600 font-medium mt-1">
                  {effectiveTotal <= 2 ? 'Twin Sharing' : 
                   effectiveTotal <= 4 ? '2 Rooms' : 
                   effectiveTotal <= 6 ? '3 Rooms' : 'Multiple Rooms'}
                </p>
              </div>
            </div>
          </div>
          

        </div>
      </div>
    </div>
  );
};

export default ProductPageFilterBar;

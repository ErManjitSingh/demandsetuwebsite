import React, { useState } from 'react';
import { Car, Users, Package, Edit3, CheckCircle, MapPin } from 'lucide-react';
import { IMAGES } from '../../constants/images';

const VehicleSelection = ({ packageData, selectedVehicle, setSelectedVehicle }) => {
  const [showVehicleModal, setShowVehicleModal] = useState(false);

  const getVehicleData = () => {
    // Access the real backend data structure - this is the correct path
    const cabs = packageData?.cabs?.travelPrices?.selectedCabs || {};
    
    console.log('VehicleSelection - packageData:', packageData);
    console.log('VehicleSelection - cabs path:', packageData?.cabs);
    console.log('VehicleSelection - cabs.travelPrices:', packageData?.cabs?.travelPrices);
    console.log('VehicleSelection - cabs.travelPrices.selectedCabs:', cabs);
    
    if (Object.keys(cabs).length > 0) {
      // Transform the data structure to match our component expectations
      const transformedCabs = {};
      Object.entries(cabs).forEach(([cabType, cabArray]) => {
        if (Array.isArray(cabArray) && cabArray.length > 0) {
          const cab = cabArray[0]; // Take the first cab of each type
          

          
          // Get the correct price based on season - this matches the working logic
          const onSeasonPrice = Number(cab.prices?.onSeasonPrice) || 0;
          const offSeasonPrice = Number(cab.prices?.offSeasonPrice) || 0;
          const currentPrice = onSeasonPrice > 0 ? onSeasonPrice : offSeasonPrice;
          
          transformedCabs[`${cabType} Transfer`] = {
            vehicleType: cab.vehicleType || cab.cabName || cabType,
            category: cab.category || 'Standard',
            capacity: `${cab.capacity || 4} Seater`,
            luggage: `${cab.luggage || 2} Luggage`,
            image: cab.image || IMAGES.HIGH_QUALITY.CAR_1,
            price: `₹${currentPrice.toLocaleString('en-IN')}`,
            onSeasonPrice: onSeasonPrice,
            offSeasonPrice: offSeasonPrice,
            features: cab.features || ['AC', 'GPS', 'Professional Driver', 'Insurance'],
            route: cab.route || `${cabType} Transfer`,
            distance: cab.distance || 'N/A',
            duration: cab.duration || 'N/A',
            cabType: cabType,
            cabName: cab.cabName
          };
        }
      });
      return transformedCabs;
    }
    
    // Fallback vehicle data with more realistic information
    return {
      'Delhi-Shimla': {
        vehicleType: 'Toyota Innova',
        category: 'Premium SUV',
        capacity: '6 Seater',
        luggage: '6 Luggage',
        image: IMAGES.HIGH_QUALITY.CAR_1,
        price: '₹14,500',
        onSeasonPrice: 14500,
        offSeasonPrice: 12000,
        features: ['AC', 'GPS', 'Professional Driver', 'Insurance', 'WiFi', 'Refreshments'],
        route: 'Delhi → Shimla',
        distance: '350 km',
        duration: '8-10 hours',
        cabType: 'Delhi-Shimla',
        cabName: 'Delhi-Shimla Transfer'
      },
      'Shimla-Manali': {
        vehicleType: 'Toyota Innova',
        category: 'Premium SUV',
        capacity: '6 Seater',
        luggage: '6 Luggage',
        image: IMAGES.HIGH_QUALITY.CAR_2,
        price: '₹12,000',
        onSeasonPrice: 12000,
        offSeasonPrice: 10000,
        features: ['AC', 'GPS', 'Professional Driver', 'Insurance', 'WiFi', 'Refreshments'],
        route: 'Shimla → Manali',
        distance: '250 km',
        duration: '6-8 hours',
        cabType: 'Shimla-Manali',
        cabName: 'Shimla-Manali Transfer'
      }
    };
  };

  const vehicles = getVehicleData();

  // Safety check for vehicles
  if (!vehicles || typeof vehicles !== 'object') {
    return (
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="p-6 lg:p-8 border-b border-gray-100">
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">Transportation</h2>
          <p className="text-gray-600">Comfortable and reliable vehicles for your journey</p>
        </div>
        <div className="p-6 lg:p-8">
          <p className="text-gray-500">Vehicle information is being loaded...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
      
      {/* Section Header */}
      <div className="p-6 lg:p-8 border-b border-gray-100">
        <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">Transportation</h2>
        <p className="text-gray-600">Comfortable and reliable vehicles for your journey</p>
      </div>

      {/* Vehicle Cards */}
      <div className="p-6 lg:p-8 space-y-6">
        {Object.entries(vehicles).map(([route, vehicle]) => (
          <div key={route} className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all duration-300">
            
            {/* Route Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <Car className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <span className="font-semibold text-gray-900 text-lg">Private Transfer</span>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span>{vehicle.route}</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setShowVehicleModal(true)}
                className="px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl text-sm font-medium hover:from-orange-600 hover:to-orange-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                CHANGE VEHICLE
              </button>
            </div>

            {/* Vehicle Details */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Vehicle Image */}
              <div className="lg:col-span-1">
                <div className="relative h-48 rounded-xl overflow-hidden shadow-lg">
                  <img 
                    src={vehicle.image} 
                    alt={vehicle.vehicleType}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm px-3 py-2 rounded-lg shadow-lg">
                    <span className="text-xs font-bold text-gray-900 uppercase tracking-wide">Premium</span>
                  </div>
                  <div className="absolute bottom-3 right-3 bg-blue-600 text-white px-3 py-1 rounded-lg text-sm font-semibold">
                    {vehicle.category}
                  </div>
                </div>
              </div>

              {/* Vehicle Information */}
              <div className="lg:col-span-2 space-y-6">
                
                {/* Vehicle Name & Category */}
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    Transfer in {vehicle.vehicleType}
                  </h3>
                  <div className="flex items-center gap-6 text-sm text-gray-600">
                    <div className="flex items-center gap-2 bg-blue-50 px-3 py-2 rounded-lg">
                      <Users className="w-4 h-4 text-blue-600" />
                      <span className="font-medium">{vehicle.capacity}</span>
                    </div>
                    <div className="flex items-center gap-2 bg-green-50 px-3 py-2 rounded-lg">
                      <Package className="w-4 h-4 text-green-600" />
                      <span className="font-medium">{vehicle.luggage}</span>
                    </div>
                    <div className="flex items-center gap-2 bg-purple-50 px-3 py-2 rounded-lg">
                      <MapPin className="w-4 h-4 text-purple-600" />
                      <span className="font-medium">{vehicle.distance}</span>
                    </div>
                  </div>
                </div>

                {/* Route Information */}
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-sm text-gray-600">Route</span>
                      <p className="font-semibold text-gray-900">{vehicle.route}</p>
                    </div>
                    <div>
                      <span className="text-sm text-gray-600">Duration</span>
                      <p className="font-semibold text-gray-900">{vehicle.duration}</p>
                    </div>
                  </div>
                </div>

                {/* Vehicle Features */}
                <div className="grid grid-cols-2 gap-3">
                  {vehicle.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm bg-green-50 px-3 py-2 rounded-lg">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-gray-700 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Price Information */}
                <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-sm text-gray-600 font-medium">Transfer Cost</span>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-3xl font-bold text-blue-900">{vehicle.price}</span>
                        {vehicle.onSeasonPrice !== vehicle.offSeasonPrice && (
                          <span className="text-sm text-gray-500">
                            (Off-season: ₹{vehicle.offSeasonPrice.toLocaleString('en-IN')})
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
                        <Car className="w-8 h-8 text-white" />
                      </div>
                    </div>
                  </div>
                </div>

              </div>

            </div>

          </div>
        ))}
      </div>

      {/* Vehicle Selection Modal */}
      {showVehicleModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 max-w-4xl w-full mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-semibold text-gray-900">Select Vehicle</h3>
              <button 
                onClick={() => setShowVehicleModal(false)}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                ✕
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Economy Option */}
              <div className="border-2 border-gray-200 rounded-xl p-6 hover:border-blue-300 cursor-pointer transition-all duration-300 hover:shadow-lg">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-20 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                    <Car className="w-8 h-8 text-gray-600" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900">Swift Dzire</h4>
                    <p className="text-sm text-gray-600">Economy Sedan</p>
                    <div className="flex items-center gap-1 mt-1">
                      <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Best Value</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-gray-500" />
                    <span>4 Seater</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Package className="w-4 h-4 text-gray-500" />
                    <span>2 Luggage</span>
                  </div>
                  <div className="text-2xl font-bold text-green-600">₹8,500</div>
                </div>
              </div>

              {/* Premium Option */}
              <div className="border-2 border-gray-200 rounded-xl p-6 hover:border-blue-300 cursor-pointer transition-all duration-300 hover:shadow-lg">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-20 h-16 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center">
                    <Car className="w-8 h-8 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900">Toyota Innova</h4>
                    <p className="text-sm text-gray-600">Premium SUV</p>
                    <div className="flex items-center gap-1 mt-1">
                      <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">Popular</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-gray-500" />
                    <span>6 Seater</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Package className="w-4 h-4 text-gray-500" />
                    <span>6 Luggage</span>
                  </div>
                  <div className="text-2xl font-bold text-blue-600">₹14,500</div>
                </div>
              </div>

              {/* Luxury Option */}
              <div className="border-2 border-gray-200 rounded-xl p-6 hover:border-blue-300 cursor-pointer transition-all duration-300 hover:shadow-lg">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-20 h-16 bg-gradient-to-br from-purple-100 to-purple-200 rounded-lg flex items-center justify-center">
                    <Car className="w-8 h-8 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900">Mercedes E-Class</h4>
                    <p className="text-sm text-gray-600">Luxury Sedan</p>
                    <div className="flex items-center gap-1 mt-1">
                      <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full">Premium</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-gray-500" />
                    <span>4 Seater</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Package className="w-4 h-4 text-gray-500" />
                    <span>3 Luggage</span>
                  </div>
                  <div className="text-2xl font-bold text-purple-600">₹22,000</div>
                </div>
              </div>

              {/* Tempo Traveller */}
              <div className="border-2 border-gray-200 rounded-xl p-6 hover:border-blue-300 cursor-pointer transition-all duration-300 hover:shadow-lg">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-20 h-16 bg-gradient-to-br from-orange-100 to-orange-200 rounded-lg flex items-center justify-center">
                    <Car className="w-8 h-8 text-orange-600" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900">Tempo Traveller</h4>
                    <p className="text-sm text-gray-600">Group Transport</p>
                    <div className="flex items-center gap-1 mt-1">
                      <span className="text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded-full">Group</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-gray-500" />
                    <span>12 Seater</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Package className="w-4 h-4 text-gray-500" />
                    <span>12 Luggage</span>
                  </div>
                  <div className="text-2xl font-bold text-orange-600">₹18,000</div>
                </div>
              </div>

            </div>
            
            <div className="mt-8 flex gap-4">
              <button 
                onClick={() => setShowVehicleModal(false)}
                className="flex-1 px-6 py-3 border-2 border-gray-300 rounded-xl hover:bg-gray-50 font-medium transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => setShowVehicleModal(false)}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 font-medium transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Select Vehicle
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default VehicleSelection;

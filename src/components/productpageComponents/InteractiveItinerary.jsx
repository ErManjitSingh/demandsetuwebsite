import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Car, MapPin, Clock, Calendar } from 'lucide-react';

const InteractiveItinerary = ({ packageData, selectedDate }) => {
  const [expandedDays, setExpandedDays] = useState(new Set([0])); // First day expanded by default

  const toggleDay = (dayIndex) => {
    const newExpanded = new Set(expandedDays);
    if (newExpanded.has(dayIndex)) {
      newExpanded.delete(dayIndex);
    } else {
      newExpanded.add(dayIndex);
    }
    setExpandedDays(newExpanded);
  };

  const getItineraryDays = () => {
    const itineraryDays = packageData.package?.itineraryDays || [];
    if (itineraryDays.length === 0) {
      // Fallback itinerary if none exists
      return [
        {
          day: 1,
          title: 'Arrival in Delhi & Transfer to Shimla',
          description: 'Arrive in Delhi by Air or Train. Our cab will pick you up and drive to Shimla. Check in the hotel. Stay and meals as per package.',
          city: 'Shimla',
          date: selectedDate
        },
        {
          day: 2,
          title: 'Shimla Local Sightseeing',
          description: 'Explore the beautiful hill station of Shimla with local sightseeing.',
          city: 'Shimla',
          date: new Date(selectedDate).setDate(new Date(selectedDate).getDate() + 1)
        },
        {
          day: 3,
          title: 'Shimla → Manali (via Kullu)',
          description: 'Travel from Shimla to Manali via Kullu Valley.',
          city: 'Manali',
          date: new Date(selectedDate).setDate(new Date(selectedDate).getDate() + 2)
        },
        {
          day: 4,
          title: 'Manali Local Sightseeing',
          description: 'Explore the beautiful hill station of Manali with local sightseeing.',
          city: 'Manali',
          date: new Date(selectedDate).setDate(new Date(selectedDate).getDate() + 3)
        },
        {
          day: 5,
          title: 'Excursion to Solang Valley & Rohtang Pass',
          description: 'Visit Solang Valley and Rohtang Pass for adventure activities.',
          city: 'Manali',
          date: new Date(selectedDate).setDate(new Date(selectedDate).getDate() + 4)
        },
        {
          day: 6,
          title: 'Manali → Delhi (Departure)',
          description: 'Travel back to Delhi from Manali. Departure.',
          city: 'Delhi',
          date: new Date(selectedDate).setDate(new Date(selectedDate).getDate() + 5)
        }
      ];
    }
    return itineraryDays;
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const itineraryDays = getItineraryDays();

  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
      
      {/* Section Header */}
      <div className="p-6 lg:p-8 border-b border-gray-100">
        <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">TRIP ITINERARY</h2>
        <p className="text-gray-600">Your detailed day-by-day travel plan</p>
      </div>

      {/* Itinerary Days */}
      <div className="divide-y divide-gray-100">
        {itineraryDays.map((day, index) => (
          <div key={index} className="p-6 lg:p-8">
            
            {/* Day Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="bg-orange-500 text-white px-4 py-2 rounded-full font-bold text-lg">
                  DAY {day.day}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">{day.title}</h3>
                  <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{day.city}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{formatDate(day.date)}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <button
                onClick={() => toggleDay(index)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                {expandedDays.has(index) ? (
                  <ChevronUp className="w-6 h-6" />
                ) : (
                  <ChevronDown className="w-6 h-6" />
                )}
              </button>
            </div>

            {/* Day Content */}
            {expandedDays.has(index) && (
              <div className="space-y-6">
                
                {/* Day Description */}
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-gray-700 leading-relaxed">{day.description}</p>
                </div>

                {/* Private Transfer Section */}
                <div className="border border-gray-200 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Car className="w-5 h-5 text-blue-600" />
                      <span className="font-semibold text-gray-900">Private Transfer</span>
                    </div>
                    <button className="px-4 py-2 bg-orange-500 text-white rounded-lg text-sm font-medium hover:bg-orange-600 transition-colors">
                      CHANGE VEHICLE
                    </button>
                  </div>
                  
                  {/* Vehicle Information */}
                  <div className="flex items-center gap-4">
                    <div className="w-24 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
                      <Car className="w-8 h-8 text-gray-400" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Transfer in Toyota Innova | SUV</h4>
                      <p className="text-sm text-gray-600">6 Seater • 6 Luggage</p>
                    </div>
                  </div>
                </div>

                {/* Additional Day Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Accommodation */}
                  <div className="bg-blue-50 rounded-xl p-4">
                    <h4 className="font-semibold text-blue-900 mb-2">Accommodation</h4>
                    <p className="text-sm text-blue-700">Premium hotel in {day.city}</p>
                  </div>

                  {/* Meals */}
                  <div className="bg-green-50 rounded-xl p-4">
                    <h4 className="font-semibold text-green-900 mb-2">Meals</h4>
                    <p className="text-sm text-green-700">Breakfast, Lunch & Dinner included</p>
                  </div>

                </div>

              </div>
            )}

          </div>
        ))}
      </div>

    </div>
  );
};

export default InteractiveItinerary;


import React from 'react';
import { PlaneTakeoff, PlaneLanding, Clock } from 'lucide-react';

const FlightsTabContent = ({ flightsData }) => (
  <div className="w-full my-6 p-6 bg-gray-50 rounded-lg">
    <h2 className="text-3xl font-bold text-orange-500 mb-4">Flights</h2>
    {!flightsData || flightsData.length === 0 ? (
      <div className="text-gray-500">No flight information available.</div>
    ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {flightsData.map((flight, idx) => (
          <div
            key={idx}
            className="bg-white rounded-xl shadow-lg p-4 flex flex-col items-start border-2 border-orange-100 hover:shadow-xl transition-all"
          >
            <div className="font-semibold text-gray-800 text-lg mb-1 flex items-center gap-2">
              {flight.from && flight.from.toLowerCase().includes('delhi') ? (
                <PlaneTakeoff className="text-orange-400 w-5 h-5" />
              ) : (
                <PlaneLanding className="text-orange-400 w-5 h-5" />
              )}
              {flight.airline}
            </div>
            <div className="text-gray-600 text-base mb-1">
              {flight.from} → {flight.to}
            </div>
            <div className="text-gray-500 text-sm flex items-center gap-1">
              <Clock className="w-4 h-4 text-gray-500" />
              {flight.time}
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
);

export default FlightsTabContent;

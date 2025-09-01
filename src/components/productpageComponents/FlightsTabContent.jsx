import React from 'react';
import { PlaneTakeoff, PlaneLanding, Clock } from 'lucide-react';

const FlightsTabContent = ({ flightsData }) => (
  <div className="my-6 w-full rounded-lg bg-gray-50 p-6">
    <h2 className="mb-4 text-3xl font-bold text-orange-500">Flights</h2>
    {!flightsData || flightsData.length === 0 ? (
      <div className="text-gray-500">No flight information available.</div>
    ) : (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {flightsData.map((flight, idx) => (
          <div
            key={idx}
            className="flex flex-col items-start rounded-xl border-2 border-orange-100 bg-white p-4 shadow-lg transition-all hover:shadow-xl"
          >
            <div className="mb-1 flex items-center gap-2 text-lg font-semibold text-gray-800">
              {flight.from && flight.from.toLowerCase().includes('delhi') ? (
                <PlaneTakeoff className="h-5 w-5 text-orange-400" />
              ) : (
                <PlaneLanding className="h-5 w-5 text-orange-400" />
              )}
              {flight.airline}
            </div>
            <div className="mb-1 text-base text-gray-600">
              {flight.from} → {flight.to}
            </div>
            <div className="flex items-center gap-1 text-sm text-gray-500">
              <Clock className="h-4 w-4 text-gray-500" />
              {flight.time}
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
);

export default FlightsTabContent;

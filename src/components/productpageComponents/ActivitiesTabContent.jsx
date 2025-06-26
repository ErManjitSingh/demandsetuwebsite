import React from 'react';
import { Utensils } from 'lucide-react';

const ActivitiesTabContent = ({ activitiesData }) => (
  <div className="w-full my-6 p-6 bg-gray-50 rounded-lg">
    <h2 className="text-3xl font-bold text-orange-500 mb-4">Activities</h2>
    {!activitiesData || activitiesData.length === 0 ? (
      <div className="text-gray-500">No activities information available.</div>
    ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {activitiesData.map((activity, idx) => (
          <div
            key={idx}
            className="bg-white rounded-xl shadow-lg p-4 flex flex-col items-start border-2 border-orange-100 hover:shadow-xl transition-all"
          >
            <div className="font-semibold text-gray-800 text-lg  mb-1 flex items-center gap-2">
              <Utensils className="text-orange-400 w-5 h-5" />
              {activity.name}
            </div>
            <div className="text-gray-600 text-base">{activity.description}</div>
          </div>
        ))}
      </div>
    )}
  </div>
);

export default ActivitiesTabContent;

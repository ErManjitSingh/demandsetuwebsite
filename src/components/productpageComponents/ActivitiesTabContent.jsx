import React from 'react';
import { Utensils } from 'lucide-react';

const ActivitiesTabContent = ({ activitiesData }) => (
  <div className="my-6 w-full rounded-lg bg-gray-50 p-6">
    <h2 className="mb-4 text-3xl font-bold text-orange-500">Activities</h2>
    {!activitiesData || activitiesData.length === 0 ? (
      <div className="text-gray-500">No activities information available.</div>
    ) : (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {activitiesData.map((activity, idx) => (
          <div
            key={idx}
            className="flex flex-col items-start rounded-xl border-2 border-orange-100 bg-white p-4 shadow-lg transition-all hover:shadow-xl"
          >
            <div className="mb-1 flex items-center  gap-2 text-lg font-semibold text-gray-800">
              <Utensils className="h-5 w-5 text-orange-400" />
              {activity.name}
            </div>
            <div className="text-base text-gray-600">{activity.description}</div>
          </div>
        ))}
      </div>
    )}
  </div>
);

export default ActivitiesTabContent;

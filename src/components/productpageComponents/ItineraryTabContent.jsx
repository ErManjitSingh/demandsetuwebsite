import React from 'react';
import Accordion from './Accordion';

const ItineraryTabContent = ({ itineraryData }) => {
  // Map API data to Accordion format
  const items = (itineraryData || []).map(day => {
    const title = `Day ${day.day}${
      day.selectedItinerary?.itineraryTitle ? ' - ' + day.selectedItinerary.itineraryTitle : ''
    }`;
    const content = (
      <div>
        {day.selectedItinerary?.itineraryDescription && (
          <div
            className="mb-2"
            dangerouslySetInnerHTML={{
              __html: day.selectedItinerary.itineraryDescription.replace(/\n/g, '<br/>'),
            }}
          />
        )}
        {Array.isArray(day.selectedItinerary?.cityArea) &&
          day.selectedItinerary.cityArea.length > 0 && (
            <div className="mt-2">
              <strong>Places:</strong>
              <ul className="list-disc pl-5">
                {day.selectedItinerary.cityArea.map((place, idx) => (
                  <li key={idx}>{typeof place === 'string' ? place : place.placeName}</li>
                ))}
              </ul>
            </div>
          )}
      </div>
    );
    return { title, content };
  });

  return (
    <div className="w-full my-6 p-6 bg-gray-50 rounded-lg">
      <h2 className="text-3xl font-bold text-orange-500 mb-4">Itinerary</h2>
      <Accordion items={items} />
    </div>
  );
};

export default ItineraryTabContent;

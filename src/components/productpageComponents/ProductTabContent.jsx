import React from 'react';
import ItineraryTabContent from './ItineraryTabContent';
import StaysTabContent from './StaysTabContent';
import FlightsTabContent from './FlightsTabContent';
import TransfersTabContent from './TransfersTabContent';
import ActivitiesTabContent from './ActivitiesTabContent';

const ProductTabContent = ({ tab, packageData }) => {
  if (!packageData || !packageData.package) return null;

  // Extract data for each tab from packageData
  const itineraryData = packageData.package.itineraryDays || [];
  const staysData = packageData.hotels ? Object.values(packageData.hotels) : [];
  const flightsData = packageData.flights || [];
  const transferData = packageData.transfers || [];
  const activitiesData = packageData.activities || [];

  if (tab === 'Itinerary') {
    return <ItineraryTabContent itineraryData={itineraryData} />;
  }
  if (tab === 'Stays') {
    return <StaysTabContent staysData={staysData} />;
  }
  if (tab === 'Flights') {
    return <FlightsTabContent flightsData={flightsData} />;
  }
  if (tab === 'Transfer') {
    return <TransfersTabContent transferData={transferData} />;
  }
  if (tab === 'Activities') {
    return <ActivitiesTabContent activitiesData={activitiesData} />;
  }
  return null;
};

export default ProductTabContent;

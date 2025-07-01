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
  const transferData = packageData.cabs || [];
  const activitiesData = packageData.activities || [];
  const transportCost = packageData?.finalCosting?.breakdown?.transportCost || 0;

  if (tab === 'Itinerary') {
    return <ItineraryTabContent packageData={packageData} />;
  }
  if (tab === 'Stays') {
    return <StaysTabContent staysData={staysData} stayCities={itineraryData} />;
  }
  if (tab === 'Flights') {
    return <FlightsTabContent flightsData={flightsData} />;
  }
  if (tab === 'Transfer') {
    return <TransfersTabContent transferData={transferData} transportCost={transportCost} />;
  }
  if (tab === 'Activities') {
    return <ActivitiesTabContent activitiesData={activitiesData} />;
  }
  return null;
};

export default ProductTabContent;

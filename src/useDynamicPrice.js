import { useMemo } from 'react';

/**
 * Custom hook to select the first hotel room (with meal plan 'cp') and the first cab (with correct seasonal price)
 * from the provided package data. Returns the selected hotel room and cab objects as received from the backend.
 * @param {Object} packageData - The package data object from the backend
 * @param {string|Date} [date] - Optional date (string or Date). Defaults to today.
 * @returns {{ hotelRoom: Object|null, cab: Object|null }}
 */
function useDynamicPrice(packageData, date) {
  // Parse the date or use today
  const selectedDate = useMemo(() => {
    if (date) {
      return new Date(date);
    }
    return new Date();
  }, [date]);

  // Helper to format date as YYYY-MM-DD
  const formatDate = d => d.toISOString().split('T')[0];
  const dateStr = formatDate(selectedDate);

  // Select hotel room (first hotel, first room, meal plan 'cp')
  const hotelRoom = useMemo(() => {
    if (!packageData || !packageData.hotels) return null;
    const hotelsArr = Object.values(packageData.hotels);
    if (!hotelsArr.length) return null;
    const firstHotel = hotelsArr[0];
    if (!firstHotel || !firstHotel.roomInfo) return null;
    // If roomInfo is an array, pick first; if object, pick first value
    let room = null;
    if (Array.isArray(firstHotel.roomInfo)) {
      room = firstHotel.roomInfo[0];
    } else if (typeof firstHotel.roomInfo === 'object') {
      room = Object.values(firstHotel.roomInfo)[0];
    }
    if (!room) return null;
    // Try to find meal plan 'cp' (case-insensitive)
    // If room has mealPlans or rates, pick 'cp' if available
    // Otherwise, just return the room
    if (room.mealPlans && typeof room.mealPlans === 'object') {
      const cpPlan = Object.entries(room.mealPlans).find(([key]) => key.toLowerCase() === 'cp');
      if (cpPlan) {
        return { ...room, mealPlan: 'cp', mealPlanDetails: cpPlan[1] };
      }
    }
    // If room has rates by meal plan
    if (room.rates && typeof room.rates === 'object') {
      const cpRate = room.rates['cp'] || room.rates['CP'];
      if (cpRate) {
        return { ...room, mealPlan: 'cp', mealPlanDetails: cpRate };
      }
    }
    // If room has a meal property
    if (room.meal && room.meal.toLowerCase().includes('cp')) {
      return room;
    }
    // Fallback: just return the room
    return room;
  }, [packageData]);

  // Select cab (first cab, correct seasonal price)
  const cab = useMemo(() => {
    if (!packageData || !packageData.cabs || !packageData.cabs.selectedCabs) return null;
    const cabTypes = Object.values(packageData.cabs.selectedCabs);
    if (!cabTypes.length) return null;
    const firstCabArr = cabTypes[0];
    if (!Array.isArray(firstCabArr) || !firstCabArr.length) return null;
    const firstCab = firstCabArr[0];
    if (!firstCab || !firstCab.seasonDates || !firstCab.prices) return firstCab;
    // Determine if date is on-season or off-season
    const { seasonDates, prices } = firstCab;
    let season = 'offSeason';
    if (seasonDates.onSeason && seasonDates.onSeason.includes(dateStr)) {
      season = 'onSeason';
    }
    // Attach the correct price to the cab object
    return {
      ...firstCab,
      selectedSeason: season,
      selectedPrice: prices[season === 'onSeason' ? 'onSeasonPrice' : 'offSeasonPrice'],
    };
  }, [packageData, dateStr]);

  return { hotelRoom, cab };
}

export default useDynamicPrice;

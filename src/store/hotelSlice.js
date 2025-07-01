import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  selectedHotels: {}, // { [cityName]: hotelObject }
  selectedDate: null, // The selected hotel date (string, e.g., '2025-06-22')
  selectedRooms: {}, // { [cityName]: { [hotelId]: roomObject } }
  selectedMealPlans: {}, // { [cityName]: { [hotelId]: mealPlanString } }
  selectedHotelIds: {}, // { [cityName]: hotelId }
};

const hotelSlice = createSlice({
  name: 'hotel',
  initialState,
  reducers: {
    setSelectedHotel: (state, action) => {
      const { city, hotel } = action.payload;
      const normalizedCity = city.toLowerCase().trim();
      state.selectedHotels[normalizedCity] = hotel;
    },
    setSelectedRoom: (state, action) => {
      const { city, hotelId, room } = action.payload;
      const normalizedCity = city.toLowerCase().trim();
      state.selectedHotelIds = {
        ...state.selectedHotelIds,
        [normalizedCity]: hotelId,
      };
      state.selectedRooms = {
        ...state.selectedRooms,
        [normalizedCity]: {
          [hotelId]: room,
        },
      };
    },
    setSelectedMealPlan: (state, action) => {
      const { city, hotelId, mealPlan } = action.payload;
      const normalizedCity = city.toLowerCase().trim();
      state.selectedMealPlans = {
        ...state.selectedMealPlans,
        [normalizedCity]: {
          [hotelId]: mealPlan,
        },
      };
    },
    clearSelectedHotel: (state, action) => {
      const { city } = action.payload;
      const normalizedCity = city.toLowerCase().trim();
      delete state.selectedHotels[normalizedCity];
      delete state.selectedRooms[normalizedCity];
      delete state.selectedMealPlans[normalizedCity];
    },
    clearAllSelectedHotels: state => {
      state.selectedHotels = {};
      state.selectedRooms = {};
      state.selectedMealPlans = {};
    },
    setSelectedHotelDate: (state, action) => {
      // action.payload: date (string)
      state.selectedDate = action.payload;
    },
    clearSelectedHotelDate: state => {
      state.selectedDate = null;
    },
  },
});

export const {
  setSelectedHotel,
  setSelectedRoom,
  setSelectedMealPlan,
  clearSelectedHotel,
  clearAllSelectedHotels,
  setSelectedHotelDate,
  clearSelectedHotelDate,
} = hotelSlice.actions;
export default hotelSlice.reducer;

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
      state.selectedHotels[city] = hotel;
    },
    setSelectedRoom: (state, action) => {
      const { city, hotelId, room } = action.payload;
      state.selectedHotelIds = {
        ...state.selectedHotelIds,
        [city]: hotelId,
      };
      state.selectedRooms = {
        ...state.selectedRooms,
        [city]: {
          [hotelId]: room,
        },
      };
    },
    setSelectedMealPlan: (state, action) => {
      const { city, hotelId, mealPlan } = action.payload;
      state.selectedMealPlans = {
        ...state.selectedMealPlans,
        [city]: {
          [hotelId]: mealPlan,
        },
      };
    },
    clearSelectedHotel: (state, action) => {
      const { city } = action.payload;
      delete state.selectedHotels[city];
      delete state.selectedRooms[city];
      delete state.selectedMealPlans[city];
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

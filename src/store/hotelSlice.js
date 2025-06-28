import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  selectedHotels: {}, // { [cityName]: hotelObject }
};

const hotelSlice = createSlice({
  name: 'hotel',
  initialState,
  reducers: {
    setSelectedHotel: (state, action) => {
      const { city, hotel } = action.payload;
      state.selectedHotels[city] = hotel;
    },
    clearSelectedHotel: (state, action) => {
      const { city } = action.payload;
      delete state.selectedHotels[city];
    },
    clearAllSelectedHotels: state => {
      state.selectedHotels = {};
    },
  },
});

export const { setSelectedHotel, clearSelectedHotel, clearAllSelectedHotels } = hotelSlice.actions;
export default hotelSlice.reducer;

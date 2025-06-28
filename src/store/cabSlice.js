import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  selectedCab: null, // The selected cab object
  selectedDate: null, // The selected travel date (string, e.g., '2025-06-22')
};

const cabSlice = createSlice({
  name: 'cab',
  initialState,
  reducers: {
    setSelectedCab: (state, action) => {
      // action.payload: { cab, date }
      state.selectedCab = action.payload.cab;
      state.selectedDate = action.payload.date;
    },
    clearSelectedCab: state => {
      state.selectedCab = null;
      state.selectedDate = null;
    },
    setSelectedCabDate: (state, action) => {
      // action.payload: date (string)
      state.selectedDate = action.payload;
    },
  },
});

export const { setSelectedCab, clearSelectedCab, setSelectedCabDate } = cabSlice.actions;
export default cabSlice.reducer;

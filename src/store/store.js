import { configureStore } from '@reduxjs/toolkit';
import hotelReducer from './hotelSlice';
import cabReducer from './cabSlice';

export const store = configureStore({
  reducer: {
    hotel: hotelReducer,
    cab: cabReducer,
  },
});

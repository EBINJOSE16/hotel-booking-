// src/redux/bookingSlice.js
import { createSlice } from "@reduxjs/toolkit";

// Load bookings from localStorage if available
const savedBookings = localStorage.getItem("bookings")
  ? JSON.parse(localStorage.getItem("bookings"))
  : [];

const initialState = {
  bookings: savedBookings, 
};

const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {
    addBooking: (state, action) => {
     
      state.bookings.push(action.payload);

      localStorage.setItem("bookings", JSON.stringify(state.bookings));
    },
    removeBooking: (state, action) => {
     
      state.bookings = state.bookings.filter(
        (booking) => booking.id !== action.payload
      );
      localStorage.setItem("bookings", JSON.stringify(state.bookings));
    },
    clearBookings: (state) => {
      state.bookings = [];
      localStorage.removeItem("bookings");
    },
  },
});

export const { addBooking, removeBooking, clearBookings } = bookingSlice.actions;

export default bookingSlice.reducer;
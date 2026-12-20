import {configureStore} from '@reduxjs/toolkit';
import productReducer from "./productslice"
import bookingReducer from "./bookingslice";

const store =configureStore({
        reducer:{
            productstate:productReducer,
            bookingstate: bookingReducer, 
        }


});
export default store;
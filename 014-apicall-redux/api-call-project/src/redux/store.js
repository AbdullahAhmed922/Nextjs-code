import { configureStore } from "@reduxjs/toolkit";
import getSliceReducer from "./get/getSlice.js";

export const store = configureStore({
    reducer: {
        getSlice: getSliceReducer,
    },
});
export default store;

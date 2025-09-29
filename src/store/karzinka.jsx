import { createSlice } from "@reduxjs/toolkit";

const karzinka = createSlice({
    name: "app",
    initialState: {
        isActive: false,
        value: null,
    },
    reducers: {
        toggleTrue: (state, action) => {
            state.isActive = true;
            state.value = action.payload;
        },
        reset: (state) => {
            state.isActive = false;
            state.value = "";
        },
    },
});

export const { toggleTrue, reset } = karzinka.actions;
export default karzinka.reducer;
import { createSlice } from "@reduxjs/toolkit";

const User = createSlice({
    name: "User",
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
            state.value = null;
        },
    },
});

export const { toggleTrue, reset } = User.actions;
export default User.reducer;
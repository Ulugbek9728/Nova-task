import { createSlice } from "@reduxjs/toolkit";

const ProductItem = createSlice({
    name: "ProductItem",
    initialState: {
        value: null,
    },
    reducers: {
        toggleTrue: (state, action) => {
            state.value = action.payload;
        },
        reset: (state) => {
            state.value = null;
        },
    },
});

export const { toggleTrue, reset } = ProductItem.actions;
export default ProductItem.reducer;
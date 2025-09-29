import { createSlice } from "@reduxjs/toolkit";

const karzinka = createSlice({
    name: "karzinka",
    initialState: {
        value: [],
    },
    reducers: {
        toggleTrue: (state, action) => {
            const product = action.payload; // product.stock bo'lishi kerak
            const exist = state.value.find(item => item.id === product.id);

            if (exist) {
                if (exist.quantity < product.stock) {
                    exist.quantity += 1;
                }
            } else {
                if (product.stock > 0) {
                    state.value.push({ ...product, quantity: 1 });
                }
            }
        },
        updateQuantity: (state, action) => {
            const { id, quantity } = action.payload;
            state.value = state.value.map(item =>
                item.id === id ? { ...item, quantity } : item
            );
        },
        removeFromCart: (state, action) => {
            const id = action.payload;
            state.value = state.value.filter(item => item.id !== id);
        },
        reset: (state) => {
            state.value = [];
        },
    },
});

export const { toggleTrue, reset,updateQuantity , removeFromCart } = karzinka.actions;
export default karzinka.reducer;
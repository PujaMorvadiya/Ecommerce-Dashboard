import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { State } from "../../types";

const initialState: State = {
    cart: [],
    total: 0,
    totalItems: 0,
};

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const itemInCart = state.cart.find(
                (item) => item.id === Number(action.payload.id)
            );
            if (itemInCart) {
                itemInCart.count++;
                state.totalItems++;
                state.total += Number(itemInCart.price);
            } else {
                const item = {
                    ...action.payload,
                    count: 1,
                    id: Number(action.payload.id)
                };
                state.cart.push(item);
                state.totalItems++;
                state.total += Number(item.price);
            }
        },
        incrementQuantity: (state, action: PayloadAction<number>) => {
            const item = state.cart.find((item) => item.id === action.payload);
            if (item) {
                item.count++;
                state.totalItems++;
                state.total += item.price;
            }
        },
        decrementQuantity: (state, action: PayloadAction<number>) => {
            const item = state.cart.find((item) => item.id === action.payload);
            if (item) {
                if (item.count > 1) {
                    item.count--;
                    state.totalItems--;
                    state.total -= item.price;
                } else {
                    state.cart = state.cart.filter(item => item.id !== action.payload);
                    state.totalItems--;
                    state.total -= item.price;
                }
            }
        },
        removeFromCart: (state, action) => {
            const itemId = action.payload;
            const item = state.cart.find((item) => item.id === itemId);
            if (item) {
                state.totalItems -= item.count;
                state.total -= item.price * item.count;
                state.cart = state.cart.filter((item) => item.id !== itemId);
            }
        },
        emptyCart: (state) => {
            state.cart = [];
            state.total = 0;
            state.totalItems = 0;
        },
    },
});

export const { addToCart, incrementQuantity, decrementQuantity, removeFromCart, emptyCart, } = cartSlice.actions;
export default cartSlice.reducer;
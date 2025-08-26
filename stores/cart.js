


import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
};

const getKey = ({ productId, size = null, color = null }) => `${productId}::${size ?? "_"}::${color ?? "_"}`;

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { productId, quantity = 1, size = null, color = null } = action.payload;
      const key = getKey({ productId, size, color });
      const index = state.items.findIndex(item => item.key === key);
      if (index !== -1) {
        state.items[index].quantity += quantity;
      } else {
        state.items.push({ key, productId, size, color, quantity });
      }
    },
    incrementItem: (state, action) => {
      const { productId, size = null, color = null } = action.payload;
      const key = getKey({ productId, size, color });
      const index = state.items.findIndex(item => item.key === key);
      if (index !== -1) state.items[index].quantity += 1;
    },
    decrementItem: (state, action) => {
      const { productId, size = null, color = null } = action.payload;
      const key = getKey({ productId, size, color });
      const index = state.items.findIndex(item => item.key === key);
      if (index !== -1) {
        state.items[index].quantity -= 1;
        if (state.items[index].quantity <= 0) state.items.splice(index, 1);
      }
    },
    removeItem: (state, action) => {
      const { productId, size = null, color = null } = action.payload;
      const key = getKey({ productId, size, color });
      const index = state.items.findIndex(item => item.key === key);
      if (index !== -1) state.items.splice(index, 1);
    },
    clearCart: (state) => {
      state.items = [];
    }
  },
});

export const { addToCart, incrementItem, decrementItem, removeItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;

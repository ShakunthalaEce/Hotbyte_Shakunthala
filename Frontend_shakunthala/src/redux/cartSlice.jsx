import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  total: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    setCart: (state, action) => {
      state.items = action.payload;
      state.total = action.payload.reduce((sum, item) => sum + item.price * item.quantity, 0);
    },
    addItem: (state, action) => {
      const item = action.payload;
      const exists = state.items.find(i => i.cartItemId === item.cartItemId);
      if (exists) {
        exists.quantity += item.quantity;
      } else {
        state.items.push(item);
      }
      state.total = state.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    },
    removeItem: (state, action) => {
      const id = action.payload;
      state.items = state.items.filter(i => i.cartItemId !== id);
      state.total = state.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    },
    updateQuantity: (state, action) => {
      const { cartItemId, quantity } = action.payload;
      const item = state.items.find(i => i.cartItemId === cartItemId);
      if (item) item.quantity = quantity;
      state.total = state.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    },
    clearCart: (state) => {
      state.items = [];
      state.total = 0;
    },
  },
});

export const { setCart, addItem, removeItem, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;

import { configureStore, createSlice } from '@reduxjs/toolkit';
import { initialState } from "./mock.js";

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    addProduct(state, action) {
      state.push(action.payload);
    },
    addProducts(state, action) {
      // action.payload should be an array
      state.push(...action.payload);
    },
  },
});

export const { addProduct, addProducts } = productsSlice.actions;

const store = configureStore({
  reducer: {
    products: productsSlice.reducer,
  },
});

export default store;

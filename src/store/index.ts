import { configureStore, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import initialState from "./mock.js";
import type { Product } from "../types/Product.js";

const productsSlice = createSlice({
  name: 'products',
  initialState: initialState as Product[],
  reducers: {
    addProduct(state, action: PayloadAction<Product>) {
      state.push(action.payload);
    },
    addProducts(state, action: PayloadAction<Product[]>) {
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

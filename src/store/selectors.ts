import type { Product } from "../types/Product.js";

export const selectProducts = (state: any): Product[] => state.products;

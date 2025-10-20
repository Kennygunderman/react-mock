import type { Product } from "../types/Product.js";

export const selectProducts = (state: any): Product[] => state.products;

export const selectProductById = (id: number) => (state: any): Product | undefined =>
  state.products.find((product: Product) => product.id === id);

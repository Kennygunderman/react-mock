import React from 'react';
import { useSelector } from "react-redux";
import { selectProducts } from "../store/selectors.js";
import { useNavigate } from "react-router-dom";
import type { Product } from "../types/Product.js";

const ProductsList = () => {
  const products: Product[] = useSelector(selectProducts);
  const navigate = useNavigate();

  const handleProductClick = (id: number) => {
    navigate(`/products/${id}`);
  };
  return (
    <div>
      <h1>Products</h1>
      <a onClick={() => handleProductClick(products[0]!!.id)}>{products[0]!!.title}</a>
    </div>
  );
};

export default ProductsList;

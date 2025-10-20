import React from 'react';
import { useDispatch, useSelector } from "react-redux";
import { selectProducts } from "../store/selectors.js";
import { useNavigate } from "react-router-dom";
import type { Product } from "../types/Product.js";

const ProductsList = () => {
  const products: Product[] = useSelector(selectProducts);
  const navigate = useNavigate();
  // const dispatch = useDispatch();

  const handleProductClick = (id: number) => {
    navigate(`/products/${id}`);
  };

  const product = products[0]!!;


  return (
    <div className="products-list">
      <h1>Products</h1>
      <a
        key={product.id}
        onClick={() => handleProductClick(product.id)}
        style={{ cursor: 'pointer', color: '#2563eb', textDecoration: 'underline', fontSize: '1.1rem' }}
      >
        {product.title}
      </a>
    </div>
  );
};

export default ProductsList;

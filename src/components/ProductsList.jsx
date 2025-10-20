import React from 'react';
import {useSelector} from "react-redux";
import {selectProducts} from "../store/selectors.js";
import {useNavigate} from "react-router-dom";

const ProductsList = () => {
  const products = useSelector(selectProducts);
  const navigate = useNavigate();

  const handleProductClick = (id) => {
    navigate(`/${id}`);
  };

  return (
    <div>
      <h1>Products</h1>
      {/* TODO: Render product list and handle clicks */}
      <div onClick={() => handleProductClick(products[0].id)}>{products[0].title}</div>
    </div>
  );
};

export default ProductsList;

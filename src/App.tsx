import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ProductsList from "./components/ProductsList.js";
import ProductDetail from "./components/ProductDetail.js";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ProductsList/>}/>
        <Route path="/:id" element={<ProductDetail/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

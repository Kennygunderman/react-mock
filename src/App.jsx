import './App.css'
import React from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import ProductDetail from './components/ProductDetail';
import ProductsList from './components/ProductsList.jsx';
import { useSelector } from 'react-redux';
import { selectProducts } from './store/selectors';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ProductsList />} />
        <Route path="/:id" element={<ProductDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

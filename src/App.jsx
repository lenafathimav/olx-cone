import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import  Navbar from './components/navbar/Navbar'
import Footer from './components/footer/Footer'
import Home from './components/pages/Home'
import Login from './components/pages/Login'
import Sell from './components/pages/Sell';
import MyAds from './components/pages/MyAds';
import ProductDetail from './components/pages/ProductDetail';



const App = () => {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
         <Route path="/sell" element={<Sell />} />
          <Route path="/product/:source/:id" element={<ProductDetail />} />
          <Route path="/my-ads" element={<MyAds />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
};

export default App

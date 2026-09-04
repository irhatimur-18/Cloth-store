import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Shop from "../pages/Shop";
import Cart from "../pages/Cart";
import Wishlist from "../pages/Wishlist";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Profile from "../pages/Profile";
import ProductDetails from "../pages/ProductDetails";


const AppRoutes = () => {

  return (

    <Routes>

      {/* Public Routes */}

      <Route 
        path="/" 
        element={<Home />} 
      />

      <Route 
        path="/about" 
        element={<About />} 
      />

      <Route 
        path="/contact" 
        element={<Contact />} 
      />

      <Route 
        path="/shop" 
        element={<Shop />} 
      />

      <Route 
        path="/product/:id" 
        element={<ProductDetails />} 
      />


      {/* Authentication Routes */}

      <Route 
        path="/login" 
        element={<Login />} 
      />

      <Route 
        path="/register" 
        element={<Register />} 
      />


      {/* User Routes */}

      <Route 
        path="/cart" 
        element={<Cart />} 
      />

      <Route 
        path="/wishlist" 
        element={<Wishlist />} 
      />

      <Route 
        path="/profile" 
        element={<Profile />} 
      />


    </Routes>

  );

};


export default AppRoutes;
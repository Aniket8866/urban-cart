import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import { CartProvider } from "./context/CartContext";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import ProductDetail from "./pages/ProductDetail";
import Checkout from "./pages/Checkout";
import Confirmation from "./pages/Confirmation";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import LoginPage from "./pages/LoginPage";
import OrderSuccess from "./pages/OrderSuccess";

function App() {
  const [user, setUser] = useState(null);
  const stripePromise = loadStripe("pk_test_51RoMUUJNxriyQg6YNj01znAD9VRIjXFkTFTlKbGOHiuTkFcRwMGGHAaundS8QsRde4XW5joimGPosQn8wwbzF82f00Db4u1URi");

  return (
    <CartProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route
          path="/checkout"
          element={
            <Elements stripe={stripePromise}>
              <Checkout />
            </Elements>
          }
        />
        <Route path="/order-success/:paymentId" element={<OrderSuccess />} />
          <Route path="/confirmation" element={<Confirmation />} />
          <Route path="/login" element={<LoginPage setUser={setUser} />} />
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;

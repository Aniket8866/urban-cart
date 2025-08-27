import React, { useContext } from "react"; // Add useContext import
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux"; // Use useDispatch to dispatch actions
import { logoutUser } from "../actions"; // Import the logoutUser action
import { CartContext } from "../context/CartContext"; // Import CartContext
import logo from "../assets/logo.png";
import "./Navbar.css";

export default function Navbar() {
  const dispatch = useDispatch(); // Use useDispatch hook
  const { cartCount } = useContext(CartContext); // Access cartCount from context
  const user = useSelector((state) => state.user); // Get user from Redux store

  const handleLogout = () => {
    dispatch(logoutUser()); // Dispatch logout action
  };

  return (
    <nav>
      <Link to="/" className="logo">
        <img src={logo} alt="UrbanCart" className="logo-img" />
        <span className="logo-text">
          Urban<span className="highlight">Cart</span>
        </span>
      </Link>

      <div className="nav-links">
        <Link to="/products" className="nav-link">
          Products
        </Link>
        {user ? (
          <>
            <span className="nav-link">Welcome, {user.name}</span>
            <button className="nav-link" onClick={handleLogout}>
              Sign Out
            </button>
          </>
        ) : (
          <Link to="/login" className="nav-link">
            Login
          </Link>
        )}
        <Link to="/cart" className="nav-link">
          🛒 Cart ({cartCount})
        </Link>
      </div>
    </nav>
  );
}

import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import "./Products.css";
import tshirt from "../assets/products/classic-tshirt.jpg";
import blue_jeans from "../assets/products/blue-jeans.jpg";
import running_shoes from "../assets/products/running-shoes.jpg";
import { Link } from "react-router-dom";

export default function Products() {
  const { addToCart } = useContext(CartContext);
  const [loading, setLoading] = useState(false); // loading state
  const [message, setMessage] = useState(""); // message state

  const products = [
    {
      id: 5,
      name: "Classic White T-Shirt",
      price: 499,
      image: tshirt,
      description: "A comfortable cotton white t-shirt.",
    },
    {
      id: 6,
      name: "Blue Denim Jeans",
      price: 1299,
      image: blue_jeans,
      description: "Slim-fit stretchable denim jeans.",
    },
    {
      id: 7,
      name: "Running Shoes",
      price: 1999,
      image: running_shoes,
      description: "Lightweight and durable running shoes.",
    },
  ];

  const handleAddToCart = (product) => {
    setLoading(true); // Show loader

    setTimeout(() => {
      setLoading(false); // Hide loader
      setMessage(`${product.name} has been added to your cart.`); // Show success message
      setTimeout(() => setMessage(""), 5000); // Hide message after 5 seconds
    }, 1000); // Simulate adding delay
    addToCart({ ...product, qty: 1 }); // Add product with default qty 1
  };

  return (
    <div className="products-page">
      <h1>All Products</h1>

      {/* Message after adding product */}
      {message && <div className="cart-message-detail">{message}</div>}

      {/* Loader */}
      {loading && (
        <div className="loader-overlay">
          <div className="loader">
            <div className="spinner"></div>
            <p>Adding to Cart...</p>
          </div>
        </div>
      )}

      <div className="product-grid">
        {products.map((p) => (
          <div key={p.id} className="product-card">
            <Link to={`/products/${p.id}`} onClick={() => loading}>
              <img src={p.image} alt={p.name} />
              <h3>{p.name}</h3>
            </Link>
            <p>₹{p.price}</p>
            <button
              onClick={() => handleAddToCart(p)}
              disabled={loading} // Disable the button while loading
            >
              {loading ? "Adding..." : "Add to Cart"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

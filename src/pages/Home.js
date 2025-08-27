import React, { useContext, useState } from "react";
import "./Home.css";
import HeroSlider from "../components/HeroSlider";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

// Import local images
import shirt from "../assets/products/shirt.jpg";
import dress from "../assets/products/dress.jpg";
import sneakers from "../assets/products/sneakers.jpg";
import wallet from "../assets/products/wallet.jpg";

export default function Home() {
  const { addToCart } = useContext(CartContext);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false); // loading state

  const products = [
    { id: 1, name: "Men's Casual Shirt", price: 999, image: shirt },
    { id: 2, name: "Women's Summer Dress", price: 1499, image: dress },
    { id: 3, name: "Kids' Sneakers", price: 799, image: sneakers },
    { id: 4, name: "Leather Wallet", price: 499, image: wallet },
  ];
  const handleAddToCart = (product) => {
    setLoading(true); // Show loader
    setMessage("");
    setTimeout(() => {
      setLoading(false); // Hide loader
      setMessage(`${product.name} has been added to your cart.`); // Show success message
      setTimeout(() => setMessage(""), 5000); // Hide message after 5 seconds
    }, 1000); // Simulate adding delay
    addToCart({ ...product, qty: 1 }); // Add product with default qty 1
  };

  return (
    <div className="home">
      {/* Hero Banner */}
      <HeroSlider />

      {/* Categories */}
      <section className="categories">
        <h2>Shop by Category</h2>
        <div className="category-list">
          <div className="category-card">Men</div>
          <div className="category-card">Women</div>
          <div className="category-card">Kids</div>
          <div className="category-card">Accessories</div>
        </div>
      </section>

      {/* Featured Products */}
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
      <section className="products">
        <h2>Featured Products</h2>
        <div className="product-grid">
          {products.map((p) => (
            <div key={p.id} className="product-card">
              <Link to={`/products/${p.id}`}>
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy" // Lazy load images
                />
                <h3>{p.name}</h3>
              </Link>
              <p>₹{p.price}</p>
              <button onClick={() => handleAddToCart(p)}>Add to Cart</button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 UrbanCart. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

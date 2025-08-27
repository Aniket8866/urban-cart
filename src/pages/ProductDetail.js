import React, { useContext, useState } from "react";
import { useParams } from "react-router-dom";
import "./ProductDetail.css";
import { CartContext } from "../context/CartContext";
import tshirt from "../assets/products/classic-tshirt.jpg";
import blue_jeans from "../assets/products/blue-jeans.jpg";
import running_shoes from "../assets/products/running-shoes.jpg";
import shirt from "../assets/products/shirt.jpg";
import dress from "../assets/products/dress.jpg";
import sneakers from "../assets/products/sneakers.jpg";
import wallet from "../assets/products/wallet.jpg";

// Sample Product Data
const productData = [
  {
    id: 1,
    name: "Men's Casual Shirt",
    price: 999,
    image: shirt,
    description: "A comfortable cotton white shirt.",
  },
  {
    id: 2,
    name: "Women's Summer Dress",
    price: 1499,
    image: dress,
    description: "A comfortable cotton Summer Dress",
  },
  {
    id: 3,
    name: "Kids' Sneakers",
    price: 799,
    image: sneakers,
    description: "A comfortable Sneakers.",
  },
  {
    id: 4,
    name: "Leather Wallet",
    price: 499,
    image: wallet,
    description: "A fancy wallet.",
  },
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

export default function ProductDetail() {
  const { id } = useParams();
  const product = productData.find((p) => p.id === parseInt(id)); // Find product by ID
  const { addToCart } = useContext(CartContext); // Access Cart Context
  const [message, setMessage] = useState(""); // Success message state
  const [loading, setLoading] = useState(false); // Loading state
  const [qty, setQty] = useState(1); // Quantity state

  if (!product) return <p>Product not found</p>; // If product not found

  const handleAddToCart = () => {
    setLoading(true); // Show loader while adding to cart
    setTimeout(() => {
      addToCart({ ...product, qty }); // Add product to cart with the specified quantity
      setLoading(false); // Hide loader after adding to cart
      setMessage(`${product.name} has been added to your cart.`); // Show success message
      setTimeout(() => setMessage(""), 2000); // Hide message after 2 seconds
    }, 1000); // Simulate delay (adjust if necessary)
  };

  return (
    <div className="product-detail">
      {/* Loader */}
      {loading && (
        <div className="loader-overlay">
          <div className="loader">
            <div className="spinner"></div>
            <p>Adding to Cart...</p>
          </div>
        </div>
      )}

      {/* Success message */}
      {message && <div className="cart-message-detail">{message}</div>}

      {/* Product Image and Info */}
      <img src={product.image} alt={product.name} className="detail-img" />
      <div className="detail-info">
        <h2>{product.name}</h2>
        <p className="price">₹{product.price}</p>
        <p className="desc">{product.description}</p>

        {/* Quantity Controls */}
        <div className="qty-controls">
          <button onClick={() => setQty(qty > 1 ? qty - 1 : 1)}>-</button>
          <span>{qty}</span>
          <button onClick={() => setQty(qty + 1)}>+</button>
        </div>

        {/* Add to Cart Button */}
        <button className="add-btn" onClick={handleAddToCart} disabled={loading}>
          {loading ? "Adding..." : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}

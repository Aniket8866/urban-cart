import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from 'react-router-dom';
import "./Cart.css";

export default function Cart() {
  const { cart, removeFromCart, updateQty } = useContext(CartContext);
  const navigate = useNavigate();

  // ✅ Calculate subtotal
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  // ✅ Fixed delivery charge (you can change it)
  const deliveryCharge = cart.length > 0 ? 50 : 0;

  // ✅ GST 18%
  const gst = subtotal * 0.18;

  // ✅ Final total
  const total = subtotal + deliveryCharge + gst;

  const handleCheckout = () => {
    // Redirect to the checkout page
    navigate('/checkout');
  };


  return (
    <div className="cart">
      <h2 className="cart-title">Shopping Cart</h2>
      {cart.length === 0 ? (
        <p className="empty-msg">Your cart is empty</p>
      ) : (
        <>
          <div className="cart-list">
            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-img" />

                <div className="cart-info">
                  <h3 className="cart-name">{item.name}</h3>
                  <p className="cart-price">₹{item.price}</p>

                  <div className="qty-controls">
                    <button
                      className="qty-btn"
                      onClick={() =>
                        updateQty(item.id, item.qty > 1 ? item.qty - 1 : 1)
                      }
                    >
                      -
                    </button>
                    <span className="qty">{item.qty}</span>
                    <button
                      className="qty-btn"
                      onClick={() => updateQty(item.id, item.qty + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          {/* ✅ Subtotal Section */}
          <div className="cart-summary">
            <h3>Order Summary</h3>
            <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
            <p>Delivery: ₹{deliveryCharge.toFixed(2)}</p>
            <p>GST (18%): ₹{gst.toFixed(2)}</p>
            <h3>Total: ₹{total.toFixed(2)}</h3>
            <button className="checkout-btn" onClick={handleCheckout}>Proceed to Checkout</button>
          </div>
        </>
      )}
    </div>
  );
}

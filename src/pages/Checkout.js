import React, { useState, useContext, useEffect } from "react";
import { CartContext } from "../context/CartContext";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useStripe, useElements, CardElement } from "@stripe/react-stripe-js";
import "./Checkout.css";

export default function Checkout() {
  const { cart, setCart } = useContext(CartContext); // Get cart details and setter function
  const user = useSelector((state) => state.user); // Get user from Redux store
  const navigate = useNavigate(); // To navigate to login if not logged in

  const [email, setEmail] = useState(user ? user.email : "");
  const [firstName, setFirstName] = useState(user ? user.name : "");
  const [lastName, setLastName] = useState(user ? user.lastName : "");
  const [address, setAddress] = useState("");
  const [clientSecret, setClientSecret] = useState(""); // Store client secret

  // Redirect to login page if user is not logged in
  useEffect(() => {
    if (!user) {
      navigate("/login");
    } else {
      // Fetch clientSecret for Stripe payment
      fetch("http://localhost:3001/create-payment-intent", {
        // Ensure correct URL
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ total }),
      })
        .then((r) => r.json())
        .then((data) => setClientSecret(data.clientSecret))
        .catch(console.error);
    }
  }, [user, navigate]);

  // Calculate totals
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const deliveryCharge = cart.length > 0 ? 50 : 0; // Fixed delivery charge
  const gst = subtotal * 0.18; // 18% GST
  const total = subtotal + deliveryCharge + gst;

  // Stripe hooks
  const stripe = useStripe();
  const elements = useElements();

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return; // Stripe.js has not loaded yet or Elements is not available.
    }

    const { error, paymentIntent } = await stripe.confirmCardPayment(
      clientSecret,
      {
        payment_method: {
          card: elements.getElement(CardElement),
          billing_details: {
            name: `${firstName} ${lastName}`,
            email: email,
          },
        },
      }
    );

    if (error) {
      alert(error.message);
    } else if (paymentIntent.status === "succeeded") {
      // Send order details to the backend for email confirmation
      const orderDetails = {
        email,
        firstName,
        lastName,
        cart, // Send the cart items
        subtotal,
        deliveryCharge,
        gst,
        total,
        paymentIntentId: paymentIntent.id,
      };

      // Call the backend to send the confirmation email
      await sendOrderConfirmationEmail(orderDetails);

      // Clear cart after successful payment
      setCart([]);

      // Redirect to order confirmation page
      navigate(`/order-success/${paymentIntent.id}`);
    }
  };

  // Function to send order confirmation email via backend API
  const sendOrderConfirmationEmail = async (orderDetails) => {
    try {
      const response = await fetch("http://localhost:3001/send-order-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderDetails),
      });

      if (response.ok) {
        console.log("Order confirmation email sent successfully!");
      } else {
        console.error("Failed to send confirmation email");
      }
    } catch (error) {
      console.error("Error sending email:", error);
    }
  };

  return clientSecret ? (
    <div className="checkout">
      <div className="checkout-container">
        {/* Shipping Form Section */}
        <div className="checkout-form">
          <h2>Shipping Details</h2>
          <form onSubmit={handleFormSubmit}>
            <div className="form-group">
              <label>Email Address:</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
              />
            </div>

            <div className="form-group">
              <label>Name:</label>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Enter your first name"
                required
              />
            </div>

            <div className="form-group">
              <label>Street Address:</label>
              <textarea
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter your shipping address"
                required
              />
            </div>

            {/* Stripe Payment Section */}
            <div className="form-group">
              <label>Payment Method</label>
              <CardElement />
            </div>

            <button type="submit" className="submit-btn">
              Confirm Order
            </button>
          </form>
        </div>

        {/* Order Summary Section */}
        <div className="order-summary">
          <h3>Order Summary</h3>
          <div className="order-items">
            {cart.map((item) => (
              <div key={item.id} className="order-item">
                <img
                  src={item.image}
                  alt={item.name}
                  className="order-item-img"
                />
                <div className="order-item-info">
                  <span>{item.name}</span>
                  <span>₹{item.price}</span>
                  <span>Qty: {item.qty}</span>
                  <span>₹{item.price * item.qty}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="order-total">
            <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
            <p>Delivery: ₹{deliveryCharge.toFixed(2)}</p>
            <p>GST (18%): ₹{gst.toFixed(2)}</p>
            <h4>Total: ₹{total.toFixed(2)}</h4>
          </div>
        </div>
      </div>
    </div>
  ) : null;
}

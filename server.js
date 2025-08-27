require("dotenv").config();
const express = require("express");
const Stripe = require("stripe");
const cors = require("cors");
const nodemailer = require("nodemailer");

const app = express();
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

app.use(express.json());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN, // CORS origin from .env file
  })
);

// Nodemailer transport configuration using .env variables
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

app.post("/send-order-email", async (req, res) => {
  const {
    email,
    firstName,
    lastName,
    cart,
    subtotal,
    deliveryCharge,
    gst,
    total,
    paymentIntentId,
  } = req.body;

  // Validate required fields in the request
  if (
    !email ||
    !firstName ||
    !cart ||
    !subtotal ||
    !deliveryCharge ||
    !gst ||
    !total ||
    !paymentIntentId
  ) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  // Prepare order items as HTML
  const orderItems = cart
    .map(
      (item) =>
        `<li>${item.name} - Qty: ${item.qty} - ₹${item.price * item.qty}</li>`
    )
    .join("");

  // Compose email body
  const emailBody = `
    <h2>Order Confirmation</h2>
    <p>Thank you for your order, ${firstName}!</p>
    <p>Your payment (Payment ID: ${paymentIntentId}) has been successfully processed.</p>
    <h3>Order Summary</h3>
    <ul>
      ${orderItems}
    </ul>
    <p><strong>Subtotal:</strong> ₹${subtotal.toFixed(2)}</p>
    <p><strong>Delivery Charge:</strong> ₹${deliveryCharge.toFixed(2)}</p>
    <p><strong>GST (18%):</strong> ₹${gst.toFixed(2)}</p>
    <h4><strong>Total:</strong> ₹${total.toFixed(2)}</h4>
  `;

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email, // Send to customer's email address
    subject: "Order Confirmation - Your Order Details",
    html: emailBody,
  };

  try {
    await transporter.sendMail(mailOptions);
    res.status(200).json({ message: "Email sent successfully" });
  } catch (error) {
    console.error("Error sending email:", error);
    res.status(500).json({ error: "Failed to send email" });
  }
});

// Create a PaymentIntent
app.post("/create-payment-intent", async (req, res) => {
  try {
    const { total } = req.body; // Get the total amount from frontend (in cents)
    const paymentIntent = await stripe.paymentIntents.create({
      amount: total * 100, // amount should be in cents
      currency: "usd",
      automatic_payment_methods: { enabled: true },
    });
    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (err) {
    console.error("Error creating PaymentIntent:", err);
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🔌 Stripe backend listening on http://localhost:${PORT}`);
});

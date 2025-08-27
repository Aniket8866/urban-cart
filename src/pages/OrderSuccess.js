import React from "react";
import { useParams } from "react-router-dom";

const OrderSuccess = () => {
  const { paymentId } = useParams();

  return (
    <div>
      <h2>Thank you for your order!</h2>
      <p>Your payment was successful. Your Order ID is: {paymentId}</p>
    </div>
  );
};

export default OrderSuccess;

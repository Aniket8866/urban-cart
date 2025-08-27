import React, { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
  const [cart, setCart] = useState(storedCart);

  // Update localStorage whenever cart changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    // Check if the product is already in the cart
    const existingProductIndex = cart.findIndex((item) => item.id === product.id);

    if (existingProductIndex !== -1) {
      // Product exists in cart, update the quantity
      const updatedCart = [...cart];
      updatedCart[existingProductIndex].qty += product.qty; // Add the qty from the detail page
      setCart(updatedCart);
    } else {
      // Product is not in cart, add new product with correct qty
      setCart([...cart, { ...product, qty: product.qty }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const updateQty = (id, qty) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, qty) } : item
      )
    );
  };

  // Calculate the total number of items in the cart
  const cartCount = cart.reduce((total, item) => total + item.qty, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        setCart,         // Pass setCart to the context
        addToCart,
        removeFromCart,
        updateQty,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

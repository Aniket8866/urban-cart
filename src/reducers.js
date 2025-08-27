const initialState = {
  user: JSON.parse(localStorage.getItem("user")) || null, // Load user data from localStorage
  cart: JSON.parse(localStorage.getItem("cart")) || [],  // Load cart data from localStorage
  cartCount: 0, // Default cart count (calculated on the fly)
};

const userReducer = (state = initialState, action) => {
  switch (action.type) {
    case "LOGIN_USER":
    case "SIGNUP_USER":
      // Save user data to localStorage on login/signup
      localStorage.setItem("user", JSON.stringify(action.payload));
      return {
        ...state,
        user: action.payload,
      };
    case "LOGOUT_USER":
      // Remove user data from localStorage
      localStorage.removeItem("user");
      return {
        ...state,
        user: null,
      };
    case "ADD_TO_CART":
      const updatedCart = [...state.cart, action.payload];
      localStorage.setItem("cart", JSON.stringify(updatedCart)); // Persist cart in localStorage
      return {
        ...state,
        cart: updatedCart,
        cartCount: updatedCart.length, // Update cart count
      };
    case "REMOVE_FROM_CART":
      const filteredCart = state.cart.filter(item => item.id !== action.payload.id);
      localStorage.setItem("cart", JSON.stringify(filteredCart)); // Persist cart in localStorage
      return {
        ...state,
        cart: filteredCart,
        cartCount: filteredCart.length, // Update cart count
      };
    case "UPDATE_CART":
      const updatedCartQty = state.cart.map(item =>
        item.id === action.payload.id ? { ...item, qty: action.payload.qty } : item
      );
      localStorage.setItem("cart", JSON.stringify(updatedCartQty)); // Persist updated cart
      return {
        ...state,
        cart: updatedCartQty,
        cartCount: updatedCartQty.length, // Update cart count
      };
    default:
      return state;
  }
};

export default userReducer;

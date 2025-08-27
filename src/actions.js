// actions.js

// Action for login
export const loginUser = (userData) => {
  return {
    type: "LOGIN_USER",
    payload: userData,
  };
};

// Action for signup
export const signupUser = (userData) => {
  return {
    type: "SIGNUP_USER",
    payload: userData,
  };
};

// Other actions (e.g., cart actions) can go here...

export const addToCart = (product) => {
  return {
    type: "ADD_TO_CART",
    payload: product,
  };
};

export const removeFromCart = (product) => {
  return {
    type: "REMOVE_FROM_CART",
    payload: product,
  };
};

export const updateCart = (product) => {
  return {
    type: "UPDATE_CART",
    payload: product,
  };
};

export const logoutUser = () => {
  return {
    type: "LOGOUT_USER",
  };
};


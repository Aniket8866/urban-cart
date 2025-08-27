const initialState = {
  cartItems: [],
  cartCount: 0,
};

const cartReducer = (state = initialState, action) => {
  switch (action.type) {
    case "ADD_TO_CART":
      return {
        ...state,
        cartItems: [...state.cartItems, action.payload],
        cartCount: state.cartCount + 1,
      };
    case "REMOVE_FROM_CART":
      const newCart = state.cartItems.filter(item => item.id !== action.payload.id);
      return {
        ...state,
        cartItems: newCart,
        cartCount: newCart.length,
      };
    case "UPDATE_CART":
      return {
        ...state,
        cartItems: action.payload,
      };
    default:
      return state;
  }
};

export default cartReducer;

import React, { createContext, useReducer, useEffect } from "react";

const CartContext = createContext();

const CART_STORAGE_KEY = "shop_cart_v1";

function cartReducer(state, action) {
  switch (action.type) {
    case "INIT":
      return action.payload || [];
    case "ADD": {
      const item = action.payload;
      // merge if same product + size + color
      const idx = state.findIndex(
        (i) =>
          i.id === item.id && i.size === item.size && i.color === item.color
      );
      if (idx >= 0) {
        const copy = [...state];
        copy[idx] = {
          ...copy[idx],
          quantity: copy[idx].quantity + item.quantity,
        };
        return copy;
      }
      return [...state, item];
    }
    case "REMOVE":
      return state.filter((i) => i.key !== action.payload);
    case "CLEAR":
      return [];
    default:
      return state;
  }
}
export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, []);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      if (raw) dispatch({ type: "INIT", payload: JSON.parse(raw) });
    } catch (e) {
      console.error("Failed to load cart", e);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {
      console.error("Failed to save cart", e);
    }
  }, [cart]);

  const addToCart = ({
    id,
    name,
    price,
    image,
    size = "",
    color = "",
    quantity = 1,
  }) => {
    const item = { id, name, price, image, size, color, quantity };
    dispatch({ type: "ADD", payload: item });
  };

  const removeFromCart = (key) => dispatch({ type: "REMOVE", payload: key });
  const clearCart = () => dispatch({ type: "CLEAR" });

  const totalItems = cart.reduce((s, i) => s + (i.quantity || 0), 0);

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, clearCart, totalItems }}
    >
      {children}
    </CartContext.Provider>
  );
}

export default CartContext;

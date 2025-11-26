import React, { createContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  // Thêm sản phẩm vào giỏ
  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === item.id);
      if (existing) {
        // Nếu sản phẩm đã có, tăng số lượng
        return prev.map((p) =>
          p.id === item.id ? { ...p, quantity: p.quantity + item.quantity } : p
        );
      }
      // Nếu chưa có, thêm mới
      return [...prev, item];
    });
  };

  // Xóa giỏ
  const clearCart = () => setCart([]);

  // Tổng số lượng sản phẩm
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, clearCart, totalItems }}>
      {children}
    </CartContext.Provider>
  );
}

export default CartContext;

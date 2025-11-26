//

///////////////////////////////////////
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

// 👇 import CartProvider từ context
import { CartProvider } from "./context/CartContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* Bọc App bằng CartProvider để toàn bộ app dùng được giỏ hàng */}
    <CartProvider>
      <App />
    </CartProvider>
  </StrictMode>
);

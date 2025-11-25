import React, { useContext } from "react";
import CartContext from "../context/CartContext";

export default function Cart() {
  const ctx = useContext(CartContext) || {};
  const cart = Array.isArray(ctx.cart) ? ctx.cart : [];
  const clearCart =
    typeof ctx.clearCart === "function" ? ctx.clearCart : () => {};

  const total = cart.reduce(
    (s, i) => s + (Number(i.price) || 0) * (Number(i.quantity) || 1),
    0
  );

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Giỏ hàng</h1>
      {cart.length === 0 ? (
        <p>Giỏ hàng trống.</p>
      ) : (
        <div className="space-y-4">
          {cart.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between border rounded p-3"
            >
              <div className="flex items-center space-x-3">
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded"
                  />
                )}
                <div>
                  <div className="font-semibold">{item.name}</div>
                  <div className="text-sm text-gray-600">
                    Size: {item.size || "-"} • Color: {item.color || "-"}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-semibold">
                  {(Number(item.price) || 0).toLocaleString()} đ
                </div>
                <div className="text-sm text-gray-600">
                  Số lượng: {item.quantity}
                </div>
              </div>
            </div>
          ))}

          <div className="flex items-center justify-between mt-4">
            <div className="text-lg font-semibold">Tổng</div>
            <div className="text-xl font-bold text-red-600">
              {total.toLocaleString()} đ
            </div>
          </div>

          <div className="flex space-x-3 mt-4">
            <button
              onClick={() => clearCart()}
              className="px-4 py-2 border rounded"
            >
              Xóa giỏ
            </button>
            <button
              onClick={() => alert("Checkout not implemented")}
              className="px-4 py-2 bg-indigo-600 text-white rounded"
            >
              Thanh toán
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

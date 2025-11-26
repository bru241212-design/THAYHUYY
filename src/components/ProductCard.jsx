import { useContext } from "react";
import { Link } from "react-router-dom";
import CartContext from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="border rounded-xl shadow p-3 hover:shadow-xl transition">
      <Link
        to={`/product/${product.id}`}
        className="w-full aspect-4/3 bg-gray-100 rounded-lg overflow-hidden cursor-pointer flex items-center justify-center"
      >
        <img
          src={product.image || product.images?.[0]}
          alt={product.name}
          className="max-w-full max-h-full object-contain"
        />
      </Link>

      <h2 className="font-semibold text-lg mt-2">{product.name}</h2>
      <p className="text-red-500 font-bold">
        {product.price.toLocaleString()} đ
      </p>

      <div className="mt-3 flex space-x-2">
        <button
          onClick={(e) => {
            e.stopPropagation();
            addToCart({ ...product, quantity: 1 });
            alert("Đã thêm vào giỏ hàng");
          }}
          className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
        >
          Mua ngay
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            addToCart({ ...product, quantity: 1 });
            alert("Đã thêm vào giỏ hàng");
          }}
          className="w-12 h-12 bg-amber-500 text-white rounded-lg flex items-center justify-center hover:bg-amber-600"
        >
          🛒
        </button>
      </div>
    </div>
  );
}

import { useContext } from "react";

import CartContext from "../context/CartContext";

export default function ProductCard({ product, onClick }) {
  const handleImageKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onClick && onClick(product);
    }
  };

  const { addToCart } = useContext(CartContext);

  return (
    <div className="border rounded-xl shadow p-3 hover:shadow-lg transition">
      <div className="w-full aspect-4/3 bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center">
        <img
          src={product.image}
          alt={product.name}
          className="max-w-full max-h-full object-contain cursor-pointer"
          loading="lazy"
          onClick={() => onClick && onClick(product)}
          tabIndex={0}
          onKeyDown={handleImageKeyDown}
        />
      </div>

      <h2 className="font-semibold text-lg mt-2">{product.name}</h2>
      <p className="text-red-500 font-bold">
        {product.price.toLocaleString()} đ
      </p>
      {/* <p className="text-gray-600">{product.description}</p>
      <p className="text-gray-500">Màu: {product.color}</p>
      <p className="text-gray-500">Size: {product.size}</p>
      <p className="text-gray-500">Thương hiệu: {product.brand}</p>
      <p className="text-gray-500">Tồn kho: {product.stock}</p> */}

      <div className="mt-3 flex items-center space-x-2">
        <button
          onClick={(e) => {
            e.stopPropagation();
            addToCart({
              id: product.id,
              name: product.name,
              price: product.price,
              image: product.image,
              quantity: 1,
            });
            alert("Đã thêm vào giỏ hàng");
          }}
          className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
        >
          Mua ngay
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            addToCart({
              id: product.id,
              name: product.name,
              price: product.price,
              image: product.image,
              quantity: 1,
            });
            alert("Đã thêm vào giỏ hàng");
          }}
          className="w-12 h-12 bg-amber-500 text-white rounded-lg flex items-center justify-center hover:bg-amber-600"
          aria-label="Thêm vào giỏ"
        >
          🛒
        </button>
      </div>
    </div>
  );
}

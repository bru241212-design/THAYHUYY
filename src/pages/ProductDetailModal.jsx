import React, { useState, useMemo, useContext } from "react";
import CartContext from "../context/CartContext";
import ToastContext from "../context/ToastContext";

function AddToCartButton({ product, inStock, selectedSize, selectedColor }) {
  const { addToCart } = useContext(CartContext);
  const { showToast } = useContext(ToastContext);
  const handle = () => {
    if (!inStock) return;
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images ? product.images[0] : product.image,
      size: selectedSize,
      color: selectedColor,
      quantity: 1,
    });
    showToast("Đã thêm vào giỏ hàng");
  };
  return (
    <button
      onClick={handle}
      disabled={!inStock}
      className={`px-4 py-2 rounded text-white ${
        inStock
          ? "bg-green-600 hover:bg-green-700"
          : "bg-gray-300 cursor-not-allowed"
      }`}
    >
      Thêm vào giỏ
    </button>
  );
}

export default function ProductDetailModal({ product, onClose }) {
  // Normalize images: accept product.images (array) or product.image (single)
  const images = useMemo(() => {
    if (Array.isArray(product?.images)) return product.images;
    if (product?.image) return [product.image];
    return [];
  }, [product]);

  const [mainImage, setMainImage] = useState(images[0] || "");
  const [selectedSize, setSelectedSize] = useState(
    (product?.sizes && product.sizes[0]) || ""
  );
  const [selectedColor, setSelectedColor] = useState(
    (product?.colors && product.colors[0]) || ""
  );

  // Initial state is set from props above. We avoid synchronously
  // calling setState inside an effect to prevent cascading renders.

  if (!product) return null;

  // Determine stock: prefer explicit inStock boolean, then quantity, default true
  const inStock =
    typeof product.inStock === "boolean"
      ? product.inStock
      : typeof product.quantity === "number"
      ? product.quantity > 0
      : true;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      role="dialog"
      aria-modal="true"
      aria-label={`Chi tiết sản phẩm ${product.name}`}
    >
      <div className="bg-white rounded-lg shadow-lg w-11/12 max-w-4xl p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-600 hover:text-gray-900"
          aria-label="Close"
        >
          ✕
        </button>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Left: images */}
          <div className="md:w-1/2">
            <div className="bg-gray-100 rounded flex items-center justify-center p-4">
              {mainImage ? (
                <img
                  src={mainImage}
                  alt={product.name}
                  className="max-w-full max-h-80 object-contain"
                />
              ) : (
                <div className="text-gray-500">No image</div>
              )}
            </div>

            {images.length > 1 && (
              <div className="mt-3 flex space-x-2 overflow-x-auto">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setMainImage(img)}
                    className={`w-20 h-20 rounded overflow-hidden border-2 ${
                      mainImage === img ? "border-amber-500" : "border-gray-200"
                    }`}
                    aria-label={`Ảnh ${idx + 1}`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: details */}
          <div className="md:w-1/2">
            <h2 className="text-2xl font-bold mb-2">{product.name}</h2>

            <p className="text-xl text-red-600 font-semibold mb-2">
              {typeof product.price === "number"
                ? product.price.toLocaleString()
                : product.price}{" "}
            </p>
            {/*size + color */}
            <p className="text-gray-500">Size: {product.size}</p>
            <p className="text-gray-500">Màu: {product.color}</p>
            <p className="text-gray-500">BRAND: {product.brand}</p>

            {product.category && (
              <p className="mb-2 text-sm text-gray-600">
                Category: {product.category}
              </p>
            )}

            {/* size options */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mb-3">
                <div className="text-sm text-gray-700 mb-1">Size:</div>
                <div className="flex space-x-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`px-3 py-1 border rounded ${
                        selectedSize === s
                          ? "border-amber-500 bg-amber-50"
                          : "border-gray-200"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* color options */}
            {product.colors && product.colors.length > 0 && (
              <div className="mb-3">
                <div className="text-sm text-gray-700 mb-1">Color:</div>
                <div className="flex items-center space-x-2">
                  {product.colors.map((c) => (
                    <button
                      key={c}
                      onClick={() => setSelectedColor(c)}
                      className={`w-8 h-8 rounded-full border-2 ${
                        selectedColor === c
                          ? "ring-2 ring-amber-400"
                          : "border-gray-200"
                      }`}
                      style={{ background: c }}
                      aria-label={`Color ${c}`}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* stock status */}
            <div className="mb-4">
              <span
                className={`font-semibold ${
                  inStock ? "text-green-600" : "text-red-600"
                }`}
              >
                {inStock ? "Còn hàng" : "Hết hàng"}
              </span>
              {typeof product.quantity === "number" && (
                <span className="text-sm text-gray-500 ml-2">
                  ({product.quantity} còn lại)
                </span>
              )}
            </div>

            <div className="text-gray-700 mb-4">
              {product.description ? (
                <p>{product.description}</p>
              ) : (
                <p>Không có mô tả cho sản phẩm này.</p>
              )}
            </div>

            <div className="flex space-x-3">
              <AddToCartButton
                product={product}
                inStock={inStock}
                selectedSize={selectedSize}
                selectedColor={selectedColor}
              />
              <button onClick={onClose} className="border px-4 py-2 rounded">
                Đóng
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

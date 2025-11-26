import React, { useState, useContext, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import CartContext from "../context/CartContext";
import ToastContext from "../context/ToastContext";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  const { showToast } = useContext(ToastContext);

  const product = products.find((p) => p.id === parseInt(id, 10));

  if (!product) {
    return (
      <div className="container mx-auto p-6">
        <p>Sản phẩm không tồn tại</p>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 px-4 py-2 border rounded hover:bg-gray-100"
        >
          Quay lại
        </button>
      </div>
    );
  }

  // Chuẩn hóa variants fallback nếu sản phẩm không có variants
  const variants = product.variants || [
    {
      color: product.color || "Mặc định",
      images: product.images ? product.images : [product.image],
      sizes: Array.isArray(product.size)
        ? product.size
        : [product.size || "Free"],
    },
  ];

  const [selectedVariant, setSelectedVariant] = useState(variants[0]);
  const [selectedSize, setSelectedSize] = useState(null);
  const [mainImage, setMainImage] = useState(
    variants[0]?.images?.[0] || product.image
  );
  const [quantity, setQuantity] = useState(1);

  // Reset khi product/biến thể thay đổi
  useEffect(() => {
    const newVariants = product.variants || [
      {
        color: product.color || "Mặc định",
        images: product.images ? product.images : [product.image],
        sizes: Array.isArray(product.size)
          ? product.size
          : [product.size || "Free"],
      },
    ];
    setSelectedVariant(newVariants[0]);
    setSelectedSize(null);
    setMainImage(newVariants[0]?.images?.[0] || product.image);
    setQuantity(1);
  }, [product]);

  const inStock = (product.stock ?? 0) > 0;

  // --- Sản phẩm liên quan ---
  const relatedProducts = products.filter((p) => {
    if (p.id === product.id) return false;
    const sameCategory =
      p.category?.toLowerCase() === product.category?.toLowerCase();
    if (product.subcategory && p.subcategory) {
      return (
        sameCategory &&
        p.subcategory?.toLowerCase() === product.subcategory?.toLowerCase()
      );
    }
    return sameCategory;
  });

  const itemsPerPage = 4;
  const [relatedPage, setRelatedPage] = useState(0);

  useEffect(() => {
    setRelatedPage(0);
  }, [product.id]);

  const totalRelatedPages =
    Math.ceil(relatedProducts.length / itemsPerPage) || 1;
  const paginatedRelated = relatedProducts.slice(
    relatedPage * itemsPerPage,
    relatedPage * itemsPerPage + itemsPerPage
  );

  // --- Các sản phẩm khác / quảng cáo ---
  const otherProducts = products.filter((p) => p.id !== product.id);
  const [otherPage, setOtherPage] = useState(0);
  const totalOtherPages = Math.ceil(otherProducts.length / itemsPerPage) || 1;
  const paginatedOther = otherProducts.slice(
    otherPage * itemsPerPage,
    otherPage * itemsPerPage + itemsPerPage
  );

  useEffect(() => {
    setOtherPage(0);
  }, [product.id]);

  // --- Thêm vào giỏ / Thanh toán ---
  const handleAddToCart = () => {
    if (!inStock) return;
    if (!selectedSize) {
      alert("Vui lòng chọn size");
      return;
    }
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: mainImage,
      color: selectedVariant.color,
      size: selectedSize,
      quantity,
    });
    showToast(`Đã thêm ${quantity} sản phẩm vào giỏ hàng`);
  };

  const handleCheckout = () => {
    if (!inStock) return;
    if (!selectedSize) {
      alert("Vui lòng chọn size");
      return;
    }
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: mainImage,
      color: selectedVariant.color,
      size: selectedSize,
      quantity,
    });
    navigate("/cart");
  };

  return (
    <div className="container mx-auto p-6">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Hình ảnh */}
        <div className="md:w-1/2">
          <div className="bg-gray-100 rounded flex items-center justify-center p-4">
            <img
              src={mainImage}
              alt={product.name}
              className="max-w-full max-h-80 object-contain"
            />
          </div>

          {Array.isArray(selectedVariant.images) &&
            selectedVariant.images.length > 1 && (
              <div className="mt-3 flex space-x-2 overflow-x-auto">
                {selectedVariant.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setMainImage(img)}
                    className={`w-20 h-20 rounded overflow-hidden border-2 ${
                      mainImage === img ? "border-amber-500" : "border-gray-200"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${selectedVariant.color} ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
        </div>

        {/* Thông tin sản phẩm */}
        <div className="md:w-1/2">
          <h2 className="text-2xl font-bold mb-2">{product.name}</h2>
          <p className="text-xl text-red-600 font-semibold mb-2">
            {Number(product.price).toLocaleString()} đ
          </p>
          <p className="text-gray-500">Category: {product.category}</p>
          <p className="text-gray-500">
            Subcategory: {product.subcategory || "—"}
          </p>
          <p className="text-sm text-gray-600">{product.description}</p>

          <div className="mb-4">
            <span
              className={`font-semibold ${
                inStock ? "text-green-600" : "text-red-600"
              }`}
            >
              {inStock ? "Còn hàng" : "Hết hàng"}
            </span>
            <span className="text-sm text-gray-500 ml-2">
              ({product.stock ?? 0} còn lại)
            </span>
          </div>

          {/* Chọn màu */}
          {variants.length > 1 && (
            <div className="mb-4">
              <h4 className="font-semibold">Chọn màu:</h4>
              <div className="flex flex-wrap gap-2 mt-2">
                {variants.map((v, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setSelectedVariant(v);
                      setMainImage(v.images?.[0] || product.image);
                      setSelectedSize(null);
                      setQuantity(1);
                    }}
                    className={`px-3 py-1 border rounded ${
                      selectedVariant.color === v.color
                        ? "bg-amber-500 text-white border-amber-500"
                        : "hover:bg-gray-100"
                    }`}
                  >
                    {v.color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Chọn size */}
          <div className="mb-4">
            <h4 className="font-semibold">Chọn size:</h4>
            <div className="flex flex-wrap gap-2 mt-2">
              {(selectedVariant.sizes || ["Free"]).map((s) => (
                <button
                  key={s}
                  onClick={() => setSelectedSize(s)}
                  className={`px-3 py-1 border rounded ${
                    selectedSize === s
                      ? "bg-amber-500 text-white border-amber-500"
                      : "hover:bg-gray-100"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Chọn số lượng */}
          <div className="mb-4">
            <h4 className="font-semibold">Số lượng:</h4>
            <div className="flex items-center gap-2 mt-2">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-3 py-1 border rounded hover:bg-gray-100"
              >
                -
              </button>
              <span className="min-w-8 text-center">{quantity}</span>
              <button
                onClick={() =>
                  setQuantity((q) => Math.min(product.stock ?? 0, q + 1))
                }
                className="px-3 py-1 border rounded hover:bg-gray-100"
              >
                +
              </button>
            </div>
            {!inStock && (
              <p className="mt-2 text-sm text-red-600">
                Sản phẩm hiện hết hàng.
              </p>
            )}
          </div>

          {/* Nút hành động */}
          <div className="flex flex-wrap gap-3 mt-4">
            <button
              onClick={handleAddToCart}
              disabled={!inStock}
              className={`px-4 py-2 rounded text-white ${
                inStock
                  ? "bg-green-600 hover:bg-green-700"
                  : "bg-gray-300 cursor-not-allowed"
              }`}
            >
              Thêm vào giỏ
            </button>

            <button
              onClick={handleCheckout}
              disabled={!inStock}
              className={`px-4 py-2 rounded text-white ${
                inStock
                  ? "bg-amber-500 hover:bg-amber-600"
                  : "bg-gray-300 cursor-not-allowed"
              }`}
            >
              Thanh toán
            </button>
          </div>
        </div>
      </div>

      {/* Sản phẩm liên quan */}
      {relatedProducts.length > 0 && (
        <div className="mt-10">
          <h3 className="text-xl font-bold mb-4">Sản phẩm liên quan</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {paginatedRelated.map((rp) => (
              <ProductCard key={rp.id} product={rp} />
            ))}
          </div>
          {relatedProducts.length > itemsPerPage && (
            <div className="flex justify-center items-center gap-2 mt-4">
              <button
                disabled={relatedPage === 0}
                onClick={() => setRelatedPage((p) => Math.max(0, p - 1))}
                className="px-3 py-1 border rounded disabled:opacity-50 hover:bg-gray-100"
              >
                ← Trước
              </button>
              <span className="text-sm text-gray-600">
                Trang {relatedPage + 1} / {totalRelatedPages}
              </span>
              <button
                disabled={relatedPage + 1 >= totalRelatedPages}
                onClick={() =>
                  setRelatedPage((p) => Math.min(totalRelatedPages - 1, p + 1))
                }
                className="px-3 py-1 border rounded disabled:opacity-50 hover:bg-gray-100"
              >
                Sau →
              </button>
            </div>
          )}
        </div>
      )}

      {/* Các sản phẩm khác / quảng cáo */}
      {otherProducts.length > 0 && (
        <div className="mt-10">
          <h3 className="text-xl font-bold mb-4">Các sản phẩm khác</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {paginatedOther.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          {otherProducts.length > itemsPerPage && (
            <div className="flex justify-center items-center gap-2 mt-4">
              <button
                disabled={otherPage === 0}
                onClick={() => setOtherPage((p) => Math.max(0, p - 1))}
                className="px-3 py-1 border rounded disabled:opacity-50 hover:bg-gray-100"
              >
                ← Trước
              </button>
              <span className="text-sm text-gray-600">
                Trang {otherPage + 1} / {totalOtherPages}
              </span>
              <button
                disabled={otherPage + 1 >= totalOtherPages}
                onClick={() =>
                  setOtherPage((p) => Math.min(totalOtherPages - 1, p + 1))
                }
                className="px-3 py-1 border rounded disabled:opacity-50 hover:bg-gray-100"
              >
                Sau →
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// import { useState } from "react";
// import { useParams, useLocation, useNavigate } from "react-router-dom";
// import ProductCard from "./ProductCard";
// import ProductDetailModal from "../pages/ProductDetail";
// import { products as allProducts } from "../data/products";

// export default function ProductList() {
//   const { category, subcategory } = useParams();
//   const location = useLocation();
//   const navigate = useNavigate();

//   const query = new URLSearchParams(location.search);
//   const searchQuery = query.get("q") || "";

//   const [selectedProduct, setSelectedProduct] = useState(null);
//   const [searchInput, setSearchInput] = useState(searchQuery);

//   const handleSearch = (e) => {
//     e.preventDefault();
//     const q = searchInput.trim();
//     navigate(q ? `/search?q=${q}` : "/");
//   };

//   let filteredProducts = allProducts;

//   if (category) {
//     if (category.toLowerCase() === "nam") {
//       filteredProducts = filteredProducts.filter((p) =>
//         p.category.includes("NAM")
//       );
//     }
//     if (category.toLowerCase() === "nu") {
//       filteredProducts = filteredProducts.filter((p) =>
//         p.category.includes("NỮ")
//       );
//     }
//   }

//   if (subcategory) {
//     filteredProducts = filteredProducts.filter(
//       (p) =>
//         p.subcategory.toLowerCase().replace(/\s+/g, "-") ===
//         subcategory.toLowerCase()
//     );
//   }

//   if (searchQuery) {
//     filteredProducts = filteredProducts.filter((p) =>
//       p.name.toLowerCase().includes(searchQuery.toLowerCase())
//     );
//   }

//   // Hàm shuffle
//   const getRandomProducts = (arr, count) => {
//     const copy = [...arr];
//     for (let i = copy.length - 1; i > 0; i--) {
//       const j = Math.floor(Math.random() * (i + 1));
//       [copy[i], copy[j]] = [copy[j], copy[i]];
//     }
//     return copy.slice(0, count);
//   };

//   // Chỉ shuffle **1 lần khi mount**, không gọi trong render
//   const [randomProducts] = useState(() => getRandomProducts(allProducts, 4));

//   return (
//     <>
//       <div className="p-5 flex justify-end">
//         <form onSubmit={handleSearch} className="flex space-x-2">
//           <input
//             type="text"
//             placeholder="Nhập để tìm sản phẩm..."
//             value={searchInput}
//             onChange={(e) => setSearchInput(e.target.value)}
//             className="h-9 w-64 rounded px-3 bg-gray-100 text-gray-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
//           />
//           <button
//             type="submit"
//             className="bg-amber-500 text-white px-3 rounded hover:bg-amber-600"
//           >
//             Tìm
//           </button>
//         </form>
//       </div>

//       {filteredProducts.length === 0 ? (
//         <div className="p-5">
//           <h1 className="text-xl font-bold mb-4">KO CÓ SẢN PHẨM BẠN CẦN TÌM</h1>
//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//             {randomProducts.map((p) => (
//               <ProductCard
//                 key={p.id}
//                 product={p}
//                 onClick={() => setSelectedProduct(p)}
//               />
//             ))}
//           </div>
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-5">
//           {filteredProducts.map((p) => (
//             <ProductCard
//               key={p.id}
//               product={p}
//               onClick={() => setSelectedProduct(p)}
//             />
//           ))}
//         </div>
//       )}

//       {selectedProduct && (
//         <ProductDetailModal
//           product={selectedProduct}
//           onClose={() => setSelectedProduct(null)}
//         />
//       )}
//     </>
//   );
// }

import { useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import ProductCard from "./ProductCard";
import { products as allProducts } from "../data/products";

export default function ProductList() {
  const { category, subcategory } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const query = new URLSearchParams(location.search);
  const searchQuery = query.get("q") || "";

  const [searchInput, setSearchInput] = useState(searchQuery);

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchInput.trim();
    // Điều hướng về trang chủ kèm query để Home.jsx hiển thị kết quả
    navigate(q ? `/?q=${q}` : "/");
  };

  let filteredProducts = allProducts;

  // Lọc theo category (nam/nu)
  if (category) {
    if (category.toLowerCase() === "nam") {
      filteredProducts = filteredProducts.filter((p) =>
        p.category.includes("NAM")
      );
    }
    if (category.toLowerCase() === "nu") {
      filteredProducts = filteredProducts.filter((p) =>
        p.category.includes("NỮ")
      );
    }
  }

  // Lọc theo subcategory (chuẩn hóa dấu cách thành dấu "-")
  if (subcategory) {
    filteredProducts = filteredProducts.filter(
      (p) =>
        p.subcategory.toLowerCase().replace(/\s+/g, "-") ===
        subcategory.toLowerCase()
    );
  }

  // Lọc theo từ khóa tìm kiếm
  if (searchQuery) {
    filteredProducts = filteredProducts.filter((p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  // Hàm shuffle
  const getRandomProducts = (arr, count) => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy.slice(0, count);
  };

  // Chỉ shuffle 1 lần khi mount
  const [randomProducts] = useState(() => getRandomProducts(allProducts, 4));

  return (
    <>
      <div className="p-5 flex justify-end">
        <form onSubmit={handleSearch} className="flex space-x-2">
          <input
            type="text"
            placeholder="Nhập để tìm sản phẩm..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="h-9 w-64 rounded px-3 bg-gray-100 text-gray-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
          <button
            type="submit"
            className="bg-amber-500 text-white px-3 rounded hover:bg-amber-600"
          >
            Tìm
          </button>
        </form>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="p-5">
          <h1 className="text-xl font-bold mb-4">KO CÓ SẢN PHẨM BẠN CẦN TÌM</h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {randomProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-5">
          {filteredProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </>
  );
}

// import { useState } from "react";
// import { useParams, useLocation, useNavigate } from "react-router-dom";
// import ProductCard from "./ProductCard";
// import ProductDetailModal from "../pages/ProductDetailModal";
// import { products as allProducts } from "../data/products";

// export default function ProductList() {
//   const { gender, slug } = useParams();
//   const location = useLocation();
//   const navigate = useNavigate();

//   const query = new URLSearchParams(location.search);
//   const searchQuery = query.get("q") || "";

//   const [selectedProduct, setSelectedProduct] = useState(null);
//   const [searchInput, setSearchInput] = useState(searchQuery);

//   const handleSearch = (e) => {
//     e.preventDefault();
//     const q = searchInput.trim();
//     navigate(q ? `/?q=${q}` : "/");
//   };

//   let filteredProducts = allProducts;

//   // Lọc theo gender
//   if (gender) {
//     if (gender.toLowerCase() === "nam") {
//       filteredProducts = filteredProducts.filter((p) =>
//         p.category.includes("NAM")
//       );
//     }
//     if (gender.toLowerCase() === "nu") {
//       filteredProducts = filteredProducts.filter((p) =>
//         p.category.includes("NỮ")
//       );
//     }
//   }

//   // Lọc theo subcategory (slug)
//   if (slug) {
//     filteredProducts = filteredProducts.filter(
//       (p) =>
//         p.subcategory.toLowerCase().replace(/\s+/g, "-") === slug.toLowerCase()
//     );
//   }

//   // Lọc theo search query
//   if (searchQuery) {
//     filteredProducts = filteredProducts.filter((p) =>
//       p.name.toLowerCase().includes(searchQuery.toLowerCase())
//     );
//   }

//   return (
//     <>
//       {/* Search trong trang */}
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
//             {allProducts
//               .sort(() => 0.5 - Math.random())
//               .slice(0, 4)
//               .map((p) => (
//                 <ProductCard
//                   key={p.id}
//                   product={p}
//                   onClick={setSelectedProduct}
//                 />
//               ))}
//           </div>
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-5">
//           {filteredProducts.map((p) => (
//             <ProductCard key={p.id} product={p} onClick={setSelectedProduct} />
//           ))}
//         </div>
//       )}

//       <ProductDetailModal
//         product={selectedProduct}
//         onClose={() => setSelectedProduct(null)}
//       />
//     </>
//   );
// }

import { useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import ProductCard from "./ProductCard";
import ProductDetailModal from "../pages/ProductDetailModal";
import { products as allProducts } from "../data/products";

export default function ProductList() {
  const { category, subcategory } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const query = new URLSearchParams(location.search);
  const searchQuery = query.get("q") || "";

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchInput, setSearchInput] = useState(searchQuery);

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchInput.trim();
    navigate(q ? `/search?q=${q}` : "/");
  };

  let filteredProducts = allProducts;

  // Filter by gender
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

  // Filter by subcategory
  if (subcategory) {
    filteredProducts = filteredProducts.filter(
      (p) =>
        p.subcategory.toLowerCase().replace(/\s+/g, "-") ===
        subcategory.toLowerCase()
    );
  }

  // Filter by search
  if (searchQuery) {
    filteredProducts = filteredProducts.filter((p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  return (
    <>
      {/* Page Search */}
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
            {allProducts
              .sort(() => 0.5 - Math.random())
              .slice(0, 4)
              .map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onClick={setSelectedProduct}
                />
              ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-5">
          {filteredProducts.map((p) => (
            <ProductCard key={p.id} product={p} onClick={setSelectedProduct} />
          ))}
        </div>
      )}

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  );
}

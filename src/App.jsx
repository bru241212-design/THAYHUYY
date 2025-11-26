// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Header from "./components/navbar.jsx";
// import Home from "./pages/Home.jsx";
// import Register from "./pages/Register.jsx";
// import Login from "./pages/Login.jsx";
// import Cart from "./pages/Cart.jsx";
// import ProductList from "./components/ProductList.jsx";
// import ProductDetail from "./pages/ProductDetail.jsx";

// function App() {
//   return (
//     <Router>
//       <Header />
//       <Routes>
//         {/* Trang chủ */}
//         <Route path="/" element={<Home />} />

//         {/* Category + Subcategory */}
//         <Route
//           path="/category/:category/:subcategory"
//           element={<ProductList />}
//         />

//         {/* User */}
//         <Route path="/register" element={<Register />} />
//         <Route path="/login" element={<Login />} />

//         {/* Giỏ hàng */}
//         <Route path="/cart" element={<Cart />} />

//         {/* Chi tiết sản phẩm */}
//         <Route path="/product/:id" element={<ProductDetail />} />

//         {/* Fallback */}
//         <Route path="*" element={<Home />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;
///////////////////////////////////////////
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/navbar";
import Search from "./pages/Search";
import Home from "./pages/Home";
import CategoryPage from "./pages/CategoryPage";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";

import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/search" element={<Search />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route
          path="/category/:category/:subcategory"
          element={<CategoryPage />}
        />
      </Routes>
    </Router>
  );
}

export default App;

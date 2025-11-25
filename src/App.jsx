// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Header from "./components/navbar.jsx";
// import Home from "./pages/Home.jsx";
// import Register from "./pages/Register.jsx";
// import Login from "./pages/Login.jsx";
// import Cart from "./pages/Cart.jsx";

// import ProductList from "./components/ProductList.jsx";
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
//         <Route path="/category/:category" element={<ProductList />} />

//         {/* Search */}
//         <Route path="/search" element={<ProductList />} />

//         {/* User */}
//         <Route path="/register" element={<Register />} />
//         <Route path="/login" element={<Login />} />

//         {/* Giỏ hàng */}
//         <Route path="/cart" element={<Cart />} />

//         {/* Fallback */}
//         <Route path="*" element={<Home />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/navbar.jsx";
import Home from "./pages/Home.jsx";
import Register from "./pages/Register.jsx";
import Login from "./pages/Login.jsx";
import Cart from "./pages/Cart.jsx";
import ProductList from "./components/ProductList.jsx";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        {/* Trang chủ */}
        <Route path="/" element={<Home />} />

        {/* Category + Subcategory */}
        <Route
          path="/category/:category/:subcategory"
          element={<ProductList />}
        />
        <Route path="/category/:category" element={<ProductList />} />

        {/* Search */}
        <Route path="/search" element={<ProductList />} />

        {/* User */}
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        {/* Giỏ hàng */}
        <Route path="/cart" element={<Cart />} />

        {/* Fallback */}
        <Route path="*" element={<Home />} />
      </Routes>
    </Router>
  );
}

export default App;

// // import { useState, useContext } from "react";
// // import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// // import {
// //   faCartShopping,
// //   faUserCircle,
// // } from "@fortawesome/free-solid-svg-icons";
// // import { Link, useNavigate } from "react-router-dom";
// // import CartContext from "../context/CartContext";
// // import AuthContext from "../context/AuthContext";

// // export default function Header() {
// //   const [showUserMenu, setShowUserMenu] = useState(false);
// //   const [searchInput, setSearchInput] = useState("");
// //   const { totalItems } = useContext(CartContext);
// //   const { user, logout } = useContext(AuthContext);
// //   const navigate = useNavigate();

// //   const menuData = {
// //     "ÁO NAM": ["Áo thun", "Áo sơ mi", "Áo khoác", "Áo polo"],
// //     "QUẦN NAM": ["Quần jean", "Quần tây", "Quần short"],
// //     "ÁO NỮ": ["Áo thun", "Áo sơ mi", "Đầm", "Áo khoác"],
// //     "QUẦN NỮ": ["Quần jean", "Quần tây", "Váy"],
// //   };

// //   const handleSearch = (e) => {
// //     e.preventDefault();
// //     const q = searchInput.trim();
// //     if (q) navigate(`/search?q=${q}`);
// //     else navigate("/");
// //   };

// //   return (
// //     <>
// //       <header className="fixed top-0 left-0 right-0 bg-gray-800 z-50">
// //         <div className="p-4 flex items-center justify-between">
// //           <div className="flex items-center space-x-8">
// //             <h1 className="text-green-400 text-4xl font-bold">
// //               <a href="/">CHICCCC</a>
// //             </h1>

// //             <nav className="flex items-center space-x-6 text-white font-medium">
// //               {Object.keys(menuData).map((menu) => (
// //                 <div key={menu} className="relative group">
// //                   <span className="cursor-pointer hover:text-red-500 transition">
// //                     {menu}
// //                   </span>
// //                   <div className="absolute left-0 mt-2 w-40 bg-white text-gray-800 rounded shadow-lg py-2 opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all">
// //                     {menuData[menu].map((sub, idx) => (
// //                       <Link
// //                         key={idx}
// //                         to={`/category/${
// //                           menu.includes("NAM") ? "nam" : "nu"
// //                         }/${sub.toLowerCase().replace(/\s+/g, "-")}`}
// //                         className="block px-4 py-2 hover:bg-gray-100"
// //                       >
// //                         {sub}
// //                       </Link>
// //                     ))}
// //                   </div>
// //                 </div>
// //               ))}
// //             </nav>
// //           </div>

// //           <div className="flex items-center space-x-4">
// //             {/* Search form */}
// //             <form onSubmit={handleSearch} className="flex space-x-2">
// //               <input
// //                 type="text"
// //                 placeholder="Tìm sản phẩm..."
// //                 value={searchInput}
// //                 onChange={(e) => setSearchInput(e.target.value)}
// //                 className="h-9 w-52 rounded px-3 bg-gray-100 text-gray-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
// //               />
// //               <button
// //                 type="submit"
// //                 className="bg-amber-500 text-white px-3 rounded hover:bg-amber-600"
// //               >
// //                 Tìm
// //               </button>
// //             </form>

// //             <Link
// //               to="/cart"
// //               className="relative text-amber-300 hover:text-amber-500 transition"
// //             >
// //               <FontAwesomeIcon icon={faCartShopping} className="h-6 w-6" />
// //               {totalItems > 0 && (
// //                 <span className="absolute -top-1 -right-1 bg-amber-400 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
// //                   {totalItems}
// //                 </span>
// //               )}
// //             </Link>

// //             <div className="relative">
// //               <button
// //                 onClick={() => setShowUserMenu(!showUserMenu)}
// //                 className="text-amber-300 hover:text-amber-500 transition"
// //               >
// //                 <FontAwesomeIcon icon={faUserCircle} className="h-6 w-6" />
// //               </button>

// //               {showUserMenu && (
// //                 <div className="absolute right-0 mt-2 bg-white text-gray-800 rounded-lg shadow-lg p-3 w-48 z-10">
// //                   {user ? (
// //                     <>
// //                       <div className="px-3 py-2">Xin chào, {user.username}</div>
// //                       <button
// //                         onClick={() => {
// //                           logout();
// //                           setShowUserMenu(false);
// //                         }}
// //                         className="w-full text-left px-3 py-2 rounded hover:bg-gray-100 transition"
// //                       >
// //                         Đăng xuất
// //                       </button>
// //                     </>
// //                   ) : (
// //                     <>
// //                       <Link
// //                         to="/login"
// //                         className="block px-3 py-2 rounded hover:bg-gray-100 transition"
// //                       >
// //                         Đăng nhập
// //                       </Link>
// //                       <Link
// //                         to="/register"
// //                         className="block px-3 py-2 rounded hover:bg-gray-100 transition"
// //                       >
// //                         Đăng ký
// //                       </Link>
// //                     </>
// //                   )}
// //                 </div>
// //               )}
// //             </div>
// //           </div>
// //         </div>
// //       </header>
// //       <div className="h-16" />
// //     </>
// //   );
// // }
// //////////////////////////////////////////////////////////
// import { useState, useContext } from "react";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import {
//   faCartShopping,
//   faUserCircle,
// } from "@fortawesome/free-solid-svg-icons";
// import { Link, useNavigate } from "react-router-dom";
// import CartContext from "../context/CartContext";
// import AuthContext from "../context/AuthContext";

// export default function Header() {
//   const [showUserMenu, setShowUserMenu] = useState(false);
//   const [searchInput, setSearchInput] = useState("");
//   const { totalItems } = useContext(CartContext);
//   const { user, logout } = useContext(AuthContext);
//   const navigate = useNavigate();

//   // Menu chính + subcategory
//   const menuData = {
//     "ÁO NAM": ["ÁO THUN", "ÁO SƠ MI", "ÁO KHOÁC", "ÁO POLO"],
//     "QUẦN NAM": ["QUẦN JEAN", "QUẦN TÂY", "QUẦN SHORT"],
//     "ÁO NỮ": ["ÁO THUN", "ÁO SƠ MI", "ĐẦM", "ÁO KHOÁC"],
//     "QUẦN NỮ": ["QUẦN JEAN", "QUẦN TÂY", "VÁY"],
//   };

//   const handleSearch = (e) => {
//     e.preventDefault();
//     const q = searchInput.trim();
//     if (q) navigate(`/search?q=${q}`);
//     else navigate("/");
//   };

//   return (
//     <>
//       <header className="fixed top-0 left-0 right-0 bg-gray-800 z-50">
//         <div className="p-4 flex items-center justify-between">
//           <div className="flex items-center space-x-8">
//             <h1 className="text-green-400 text-4xl font-bold">
//               <Link to="/">CHICCCC</Link>
//             </h1>

//             <nav className="flex items-center space-x-6 text-white font-medium">
//               {Object.keys(menuData).map((menu) => (
//                 <div key={menu} className="relative group">
//                   <span className="cursor-pointer hover:text-red-500 transition">
//                     {menu}
//                   </span>
//                   <div className="absolute left-0 mt-2 w-40 bg-white text-gray-800 rounded shadow-lg py-2 opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all">
//                     {menuData[menu].map((sub, idx) => (
//                       <Link
//                         key={idx}
//                         to={`/category/${menu
//                           .toLowerCase()
//                           .replace(/\s+/g, "-")}/${sub
//                           .toLowerCase()
//                           .replace(/\s+/g, "-")}`}
//                         className="block px-4 py-2 hover:bg-gray-100"
//                       >
//                         {sub}
//                       </Link>
//                     ))}
//                   </div>
//                 </div>
//               ))}
//             </nav>
//           </div>

//           <div className="flex items-center space-x-4">
//             {/* Search form */}
//             <form onSubmit={handleSearch} className="flex space-x-2">
//               <input
//                 type="text"
//                 placeholder="Tìm sản phẩm..."
//                 value={searchInput}
//                 onChange={(e) => setSearchInput(e.target.value)}
//                 className="h-9 w-52 rounded px-3 bg-gray-100 text-gray-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
//               />
//               <button
//                 type="submit"
//                 className="bg-amber-500 text-white px-3 rounded hover:bg-amber-600"
//               >
//                 Tìm
//               </button>
//             </form>

//             <Link
//               to="/cart"
//               className="relative text-amber-300 hover:text-amber-500 transition"
//             >
//               <FontAwesomeIcon icon={faCartShopping} className="h-6 w-6" />
//               {totalItems > 0 && (
//                 <span className="absolute -top-1 -right-1 bg-amber-400 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
//                   {totalItems}
//                 </span>
//               )}
//             </Link>

//             <div className="relative">
//               <button
//                 onClick={() => setShowUserMenu(!showUserMenu)}
//                 className="text-amber-300 hover:text-amber-500 transition"
//               >
//                 <FontAwesomeIcon icon={faUserCircle} className="h-6 w-6" />
//               </button>

//               {showUserMenu && (
//                 <div className="absolute right-0 mt-2 bg-white text-gray-800 rounded-lg shadow-lg p-3 w-48 z-10">
//                   {user ? (
//                     <>
//                       <div className="px-3 py-2">Xin chào, {user.username}</div>
//                       <button
//                         onClick={() => {
//                           logout();
//                           setShowUserMenu(false);
//                         }}
//                         className="w-full text-left px-3 py-2 rounded hover:bg-gray-100 transition"
//                       >
//                         Đăng xuất
//                       </button>
//                     </>
//                   ) : (
//                     <>
//                       <Link
//                         to="/login"
//                         className="block px-3 py-2 rounded hover:bg-gray-100 transition"
//                       >
//                         Đăng nhập
//                       </Link>
//                       <Link
//                         to="/register"
//                         className="block px-3 py-2 rounded hover:bg-gray-100 transition"
//                       >
//                         Đăng ký
//                       </Link>
//                     </>
//                   )}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </header>
//       <div className="h-16" />
//     </>
//   );
// }

/////////////////////////////////////////////////////////////////////////
import { useState, useContext } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCartShopping,
  faUserCircle,
} from "@fortawesome/free-solid-svg-icons";
import { Link, useNavigate } from "react-router-dom";
import CartContext from "../context/CartContext";
import AuthContext from "../context/AuthContext";

export default function Header() {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [searchInput, setSearchInput] = useState("");
  const { totalItems } = useContext(CartContext);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const menuData = {
    "ÁO NAM": ["ÁO THUN", "ÁO SƠ MI", "ÁO KHOÁC", "ÁO POLO"],
    "QUẦN NAM": ["QUẦN JEAN", "QUẦN TÂY", "QUẦN SHORT"],
    "ÁO NỮ": ["ÁO THUN", "ÁO SƠ MI", "ĐẦM", "ÁO KHOÁC"],
    "QUẦN NỮ": ["QUẦN JEAN", "QUẦN TÂY", "VÁY"],
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchInput.trim();
    if (q) navigate(`/search?q=${q}`);
    else navigate("/");
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 bg-gray-800 z-50">
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <h1 className="text-green-400 text-4xl font-bold">
              <Link to="/">CHICCCC</Link>
            </h1>

            <nav className="flex items-center space-x-6 text-white font-medium">
              {Object.keys(menuData).map((menu) => (
                <div key={menu} className="relative group">
                  <span className="cursor-pointer hover:text-red-500 transition">
                    {menu}
                  </span>
                  <div className="absolute left-0 mt-2 w-40 bg-white text-gray-800 rounded shadow-lg py-2 opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all">
                    {menuData[menu].map((sub, idx) => (
                      <Link
                        key={idx}
                        to={`/category/${menu
                          .toLowerCase()
                          .replace(/\s+/g, "-")}/${sub
                          .toLowerCase()
                          .replace(/\s+/g, "-")}`}
                        className="block px-4 py-2 hover:bg-gray-100"
                      >
                        {sub}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            <form onSubmit={handleSearch} className="flex space-x-2">
              <input
                type="text"
                placeholder="Tìm sản phẩm..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="h-9 w-52 rounded px-3 bg-gray-100 text-gray-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              <button
                type="submit"
                className="bg-amber-500 text-white px-3 rounded hover:bg-amber-600"
              >
                Tìm
              </button>
            </form>

            <Link
              to="/cart"
              className="relative text-amber-300 hover:text-amber-500 transition"
            >
              <FontAwesomeIcon icon={faCartShopping} className="h-6 w-6" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-400 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>

            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="text-amber-300 hover:text-amber-500 transition"
              >
                <FontAwesomeIcon icon={faUserCircle} className="h-6 w-6" />
              </button>

              {showUserMenu && (
                <div className="absolute right-0 mt-2 bg-white text-gray-800 rounded-lg shadow-lg p-3 w-48 z-10">
                  {user ? (
                    <>
                      <div className="px-3 py-2">Xin chào, {user.username}</div>
                      <button
                        onClick={() => {
                          logout();
                          setShowUserMenu(false);
                        }}
                        className="w-full text-left px-3 py-2 rounded hover:bg-gray-100 transition"
                      >
                        Đăng xuất
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        to="/login"
                        className="block px-3 py-2 rounded hover:bg-gray-100 transition"
                      >
                        Đăng nhập
                      </Link>
                      <Link
                        to="/register"
                        className="block px-3 py-2 rounded hover:bg-gray-100 transition"
                      >
                        Đăng ký
                      </Link>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>
      <div className="h-16" />
    </>
  );
}

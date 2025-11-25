import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthContext from "../context/AuthContext";

export default function Register() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    phone: "",
  });

  // Cập nhật dữ liệu khi người dùng nhập
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Xử lý khi bấm nút đăng ký
  const handleSubmit = (e) => {
    e.preventDefault();

    // Kiểm tra đơn giản
    if (!formData.username || !formData.password || !formData.phone) {
      alert("Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    // Lưu và tự động đăng nhập (dev-only, client-side)
    // Sử dụng AuthContext để cập nhật trạng thái
    try {
      login(formData);
    } catch {
      localStorage.setItem("userData", JSON.stringify(formData));
    }
    alert("Đăng ký thành công!");
    navigate("/");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Đăng Ký Tài Khoản
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Tài khoản */}
          <div>
            <label className="block text-gray-700 mb-2">Tài khoản</label>
            <input
              type="text"
              name="username"
              placeholder="Nhập tài khoản..."
              value={formData.username}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Mật khẩu */}
          <div>
            <label className="block text-gray-700 mb-2">Mật khẩu</label>
            <input
              type="password"
              name="password"
              placeholder="Nhập mật khẩu..."
              value={formData.password}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Số điện thoại */}
          <div>
            <label className="block text-gray-700 mb-2">Số điện thoại</label>
            <input
              type="tel"
              name="phone"
              placeholder="Nhập số điện thoại..."
              value={formData.phone}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Nút đăng ký */}
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition duration-200"
          >
            Đăng ký
          </button>
        </form>

        <p className="text-center text-gray-600 text-sm mt-5">
          Đã có tài khoản?{" "}
          <Link to="/login" className="text-indigo-600 hover:underline">
            Đăng nhập ngay
          </Link>
        </p>
      </div>
    </div>
  );
}

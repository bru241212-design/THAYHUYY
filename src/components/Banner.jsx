// Import React và useState để sử dụng hook quản lý trạng thái
import React, { useState } from "react";

// Định nghĩa component Banner (viết hoa chữ cái đầu)
const Banner = () => {
  // Mảng chứa các đường dẫn ảnh banner (dạng URL lấy trực tiếp từ Internet)
  const banners = [
    "https://cdn.hstatic.net/files/1000253775/file/banner_wed_nang_51c09db5f3f94e2bb41c206bead62d3e.jpg",
    "https://cdn.hstatic.net/files/1000253775/file/banner_web_pc.jpg",
  ];

  // current: chỉ số (index) của ảnh đang hiển thị
  // setCurrent: hàm để thay đổi current
  const [current, setCurrent] = useState(0);

  // Hàm chuyển sang ảnh TRƯỚC đó
  const prevSlide = () => {
    // (prev - 1 + banners.length) % banners.length đảm bảo khi lùi từ ảnh đầu -> quay về ảnh cuối
    setCurrent((prev) => (prev - 1 + banners.length) % banners.length);
  };

  // Hàm chuyển sang ảnh TIẾP theo
  const nextSlide = () => {
    // (prev + 1) % banners.length đảm bảo khi tới ảnh cuối -> quay lại ảnh đầu
    setCurrent((prev) => (prev + 1) % banners.length);
  };

  // JSX trả về giao diện banner
  return (
    // div bọc toàn bộ banner
    <div className="relative w-full h-[500px] md:h-[600px] overflow-hidden bg-white">
      {/* 
        relative: để các phần tử con có thể dùng absolute 
        w-full: chiều rộng bằng toàn bộ khung cha (thường là body hoặc container)
        h-[500px]: chiều cao cố định (mobile)
        md:h-[600px]: cao hơn ở màn hình lớn
        overflow-hidden: ẩn phần ảnh bị tràn ra ngoài
        bg-white: nền trắng nếu ảnh không đủ che hết
      */}

      {/* Lặp qua từng ảnh trong mảng banners */}
      {banners.map((img, index) => (
        <img
          key={index} // key là bắt buộc khi dùng map, giúp React theo dõi từng phần tử
          src={img} // đường dẫn ảnh
          alt={`Banner ${index + 1}`} // mô tả ảnh (hữu ích cho SEO, người khiếm thị)
          loading="lazy" // giúp trình duyệt chỉ tải ảnh khi cần, tăng tốc độ trang
          className={`absolute w-full h-full object-contain transition-opacity duration-700 ease-in-out ${
            // Nếu index = current thì hiện ảnh (opacity-100), ngược lại thì ẩn (opacity-0)
            index === current ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {/* Nút chuyển sang ảnh TRƯỚC */}
      <button
        onClick={prevSlide} // Khi bấm gọi hàm prevSlide
        className="absolute left-5 top-1/2 transform -translate-y-1/2 bg-black/40 text-white px-3 py-2 rounded-full hover:bg-black/60 transition"
      >
        {/* Biểu tượng mũi tên trái ❮ */}❮
      </button>

      {/* Nút chuyển sang ảnh TIẾP */}
      <button
        onClick={nextSlide} // Khi bấm gọi hàm nextSlide
        className="absolute right-5 top-1/2 transform -translate-y-1/2 bg-black/40 text-white px-3 py-2 rounded-full hover:bg-black/60 transition"
      >
        {/* Biểu tượng mũi tên phải ❯ */}❯
      </button>

      {/* Nhóm các chấm nhỏ (dấu tròn) để hiển thị ảnh đang ở vị trí nào */}
      <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {banners.map((_, index) => (
          <div
            key={index}
            // Nếu index hiện tại = current → tô màu xanh, ngược lại màu xám
            className={`w-3 h-3 rounded-full ${
              index === current ? "bg-green-500" : "bg-gray-300"
            }`}
          ></div>
        ))}
      </div>
    </div>
  );
};

// Xuất component để file khác có thể import vào
export default Banner;

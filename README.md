# Portfolio Cá Nhân — Nguyễn Sĩ Đang

Website portfolio cá nhân giới thiệu thông tin, học vấn, mục tiêu nghề nghiệp, kỹ năng chuyên môn và các dự án web tiêu biểu của **Nguyễn Sĩ Đang** (Web Developer).

## Tính năng chính

- **Giao diện Dark Glassmorphism & Nền 3D:** Tích hợp **Three.js** tạo nền hạt phát sáng và các khối hình học 3D chuyển động parallax theo con trỏ chuột và thao tác cuộn trang.
- **Tương tác 3D & Scroll Reveal:** Hiệu ứng nghiêng 3D theo chuột kèm ánh sáng spotlight trên các thẻ thông tin và khung ảnh; kích hoạt xuất hiện mượt mà bằng `IntersectionObserver`.
- **Phân nhóm Kỹ năng dạng trượt ngang:** Chia 4 nhóm (*Ngôn ngữ lập trình & Markup*, *Framework, Thư viện & Runtime*, *Cơ sở dữ liệu*, *Kiến trúc & Công cụ*) với thanh kéo ngang, kéo chuột trực tiếp và nút điều hướng trái/phải.
- **Responsive đa thiết bị:** Tối ưu bố cục cho Desktop, Tablet và Mobile (`<= 992px`, `<= 768px`, `<= 480px`).
- **Thông tin CV & Dự án đầy đủ:**
  - Học vấn (FPT Polytechnic - HCM, GPA `3.6 / 4.0`), Kỹ năng mềm và Mục tiêu nghề nghiệp.
  - 3 dự án nổi bật (*AgriGreen*, *Flashcards Language*, *Hôm Nay Ăn Gì?*) kèm vai trò, công nghệ sử dụng, link mã nguồn GitHub và link Demo.
  - Tải CV trực tiếp (`cv.pdf`) và liên hệ nhanh qua `mailto:` / `tel:`.

## Công nghệ sử dụng

- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **3D & UI Libraries:** Three.js, Phosphor Icons, Devicon, Google Fonts (`Inter`, `Outfit`)
- **Local Server:** Node.js (`http`, `fs`, `path` trong `server.js`)

## Cấu trúc thư mục

```text
Portfolio/
├── index.html               # Trang chính của portfolio
├── style.css                # Giao diện, hiệu ứng 3D/hover và responsive mobile
├── script.js                # Three.js 3D background, 3D tilt, scroll reveal & carousel kỹ năng
├── server.js                # HTTP server đơn giản bằng Node.js để chạy local
├── cv.pdf                   # File CV PDF tải xuống trực tiếp
├── profile.jpg              # Ảnh đại diện
├── project-agrigreen.jpg    # Ảnh minh họa dự án AgriGreen
├── project-flashcard.jpg    # Ảnh minh họa dự án Flashcards Language
├── project-homnayangi.jpg   # Ảnh minh họa dự án Hôm Nay Ăn Gì?
└── README.md                # Tài liệu hướng dẫn dự án
```

## Chạy dự án ở local

Yêu cầu máy đã cài **Node.js**.

1. Clone repository:

```bash
git clone https://github.com/sidang29092004/Portfolio.git
cd Portfolio
```

2. Khởi chạy server local:

```bash
node server.js
```

3. Mở trình duyệt và truy cập:

```text
http://localhost:3000/
```

## Liên hệ

- **Email:** [nguyensidangdev@gmail.com](mailto:nguyensidangdev@gmail.com)
- **GitHub:** [https://github.com/sidang29092004](https://github.com/sidang29092004)
- **Địa chỉ:** Trung Mỹ Tây, TP. Hồ Chí Minh

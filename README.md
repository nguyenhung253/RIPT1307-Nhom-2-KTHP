#  QStack - Modern Developer Discussion & Q&A Platform

<div align="center">
  <img src="public/qstack-logo.svg" alt="QStack Logo" width="120" height="120" />
  <p><em>Nền tảng Hỏi đáp, Thảo luận & Trò chuyện trực tuyến dành cho Cộng đồng Lập trình viên</em></p>

  [![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
  [![Ant Design](https://img.shields.io/badge/Ant%20Design-0190FF?style=for-the-badge&logo=antdesign&logoColor=white)](https://ant.design/)
  [![UmiJS](https://img.shields.io/badge/UmiJS%20Max-1890FF?style=for-the-badge&logo=umi&logoColor=white)](https://umijs.org/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
</div>

---

##  Tính năng nổi bật (Features)

*   ** Bảng tin & Hỏi đáp (Q&A & Discussion Feed):** Đăng bài viết chia sẻ kiến thức, đặt câu hỏi lập trình, lọc bài viết theo tags và thảo luận sôi nổi.
*   ** Phòng Chat Real-time (Chatrooms):** Hệ thống phòng chat trực tuyến được kết nối qua Socket.io, hỗ trợ tạo phòng, ghim phòng, hiển thị danh sách thành viên nổi bật & online.
*   ** Trang Dashboard Phân tích:** Giao diện Dashboard trực quan hiển thị thống kê tổng quan về bài viết, người dùng, thẻ tag và bình luận mới nhất.
*   ** Thiết kế Tối ưu Responsive:** Giao diện hiển thị hoàn hảo trên mọi kích thước màn hình từ Desktop, Tablet cho đến các thiết bị di động.
*   ** Premium UI/UX:** Sử dụng thư viện thiết kế cao cấp Ant Design kết hợp với bộ nhận diện thương hiệu QStack hiện đại, mượt mà.

---

##  Công nghệ sử dụng (Tech Stack)

### Frontend
*   **Framework chính:** [UmiJS Max](https://umijs.org/) (React framework tối ưu hiệu năng)
*   **Giao diện & Cấu trúc:** React, Ant Design, Pro-Components
*   **Ngôn ngữ:** TypeScript
*   **Real-time Connection:** Socket.io-Client
*   **Quản lý State:** Umi model

### Backend & Database 
*   **Server Engine:** Node.js, Express
*   **Database ORM:** Prisma
*   **Database:** PostgreSQL
*   **Real-time Socket:** Socket.io

### Deploy and Maintain
*   **Cloud: AWS EC2
*   **Reverse Proxy: nginx
*   **SSL Certificate Bot
---

##  Hướng dẫn cài đặt dưới Local (Installation)

### Yêu cầu hệ thống (Prerequisites)
*   **Node.js**: Phiên bản 18.x trở lên
*   **Pnpm**: Trình quản lý gói chính thức của dự án (cài đặt qua `npm i -g pnpm`)

### Các bước cài đặt chi tiết

1.  **Tải mã nguồn dự án về máy:**
    ```bash
    git clone https://github.com/nguyenhung253/QStack.git
    cd QStack
    ```

2.  **Cài đặt các gói thư viện phụ thuộc:**
    ```bash
    pnpm install
    ```

3.  **Thiết lập biến môi trường (Environment Variables):**
    Sao chép tệp cấu hình mẫu:
    ```bash
    cp .env.example .env
    ```
    Mở file `.env` và cập nhật lại các tham số cấu hình kết nối tới Backend API nếu cần:
    ```env
    # Ví dụ cấu hình .env
    API-URL=https://api.qstackdev.tech
    x-api-key=78a14e6bae1a8844690c2c7823662b2e56690c5266e2029993a889808f95fe65
    ```

---

##  Lệnh vận hành (Development & Production Scripts)

Tại thư mục gốc của dự án, bạn có thể chạy các lệnh sau:

| Lệnh (Command) | Vai trò (Description) |
| :--- | :--- |
| **`pnpm run dev`** | Khởi chạy máy chủ phát triển tại địa chỉ `http://localhost:8000` |
| **`pnpm run build`** | Biên dịch tối ưu hóa mã nguồn và xuất bản ra thư mục `/dist` cho Production |
| **`pnpm run setup`** | Tự động sinh ra cấu hình kiểu dữ liệu TypeScript cho UmiJS |
| **`pnpm run format`** | Tự động định dạng toàn bộ mã nguồn sử dụng Prettier |

---

##  Đóng góp phát triển (Contributing)

Mọi đóng góp nhằm cải tiến dự án đều được chào đón! Quy trình đóng góp:
1. Fork dự án này.
2. Tạo nhánh tính năng mới (`git checkout -b feature/AmazingFeature`).
3. Commit thay đổi (`git commit -m 'Add some AmazingFeature'`).
4. Push nhánh của bạn (`git push origin feature/AmazingFeature`).
5. Tạo Pull Request trên GitHub.

---



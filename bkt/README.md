# Ứng dụng Ghi Nhớ Nhanh (React Native)

Đây là bài kiểm tra thực hành lập trình ứng dụng di động với **React Native** và **Expo**, hoàn thành theo yêu cầu đề bài "Ghi nhớ nhanh" (quản lý state, xử lý sự kiện, kiểm tra điều kiện dữ liệu đầu vào và cắt khoảng trắng bằng hàm `.trim()`).

---

## 📂 Cấu trúc Repository
Dự án được tổ chức theo cấu trúc tiêu chuẩn để bàn giao mã nguồn và tài liệu lý thuyết:
- `App.js`: Mã nguồn chính của ứng dụng React Native.
- `TRA_LOI.md`: Toàn bộ phần trả lời lý thuyết, phân tích các state, luồng xử lý và bảng ca kiểm thử (Test Cases).
- `README.md`: Hướng dẫn giới thiệu và mô tả cách vận hành dự án.
- `evidence/`: Thư mục chứa hình ảnh chụp màn hình minh chứng kết quả chạy thử ứng dụng.

---

## ⚙️ Các tính năng chính của ứng dụng
1. **Ô nhập dữ liệu (`TextInput`):** Cho phép người dùng gõ văn bản tự do.
2. **Nút Lưu (`Lưu`):** 
   - Tự động cắt bỏ các khoảng trắng thừa ở đầu và cuối chuỗi bằng phương thức `.trim()`.
   - Kiểm tra điều kiện: Nếu chuỗi hợp lệ (khác rỗng), hệ thống cập nhật và hiển thị chuỗi kết quả. Nếu chuỗi rỗng hoặc chỉ chứa toàn khoảng trắng, kết quả cũ được giữ nguyên (không bị ghi đè).
3. **Nút Xóa (`Xóa`):** Làm sạch ô nhập liệu và đưa vùng hiển thị kết quả về trạng thái mặc định ban đầu là *"Chưa lưu nội dung"*.
4. **Hiển thị kết quả:** Cập nhật trực quan trạng thái dữ liệu đã lưu thông qua `useState` trong React.

---

## 🛠️ Hướng dẫn cài đặt và chạy ứng dụng

Đảm bảo máy tính của bạn đã cài đặt sẵn **Node.js** và **npm** (hoặc yarn).

1. **Clone repository về máy tính:**
   ```bash
   git clone <url-repository-cua-ban>
   cd react-native-pretest
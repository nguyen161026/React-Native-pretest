# Phần trả lời lý thuyết - Bài toán "Ghi nhớ nhanh"

## 1. Phân tích bài toán
- **1.1. Dữ liệu đầu vào và kết quả giao diện:**
  - Đầu vào: Chuỗi văn bản người dùng nhập và các sự kiện tương tác (`onChange`, nút `Lưu`, nút `Xóa`).
  - Kết quả giao diện: Ban đầu / sau khi Xóa hiển thị "Chưa lưu nội dung"; Lưu hợp lệ hiển thị nội dung đã cắt khoảng trắng thừa; Lưu không hợp lệ giữ nguyên kết quả cũ.
- **1.2. Các giá trị state:**
  - `text`: Lưu trữ giá trị trong ô input.
  - `result`: Lưu trữ kết quả hiển thị ra màn hình.
- **1.3. Luồng xử lý:**
  - Khi nhập: Cập nhật vào state `text`.
  - Khi Lưu: Kiểm tra `.trim()`, nếu khác rỗng thì cập nhật vào `result`.
  - Khi Xóa: Đặt `text` về rỗng và `result` về "Chưa lưu nội dung".
- **1.4. Tình huống không hợp lệ:**
  - Người dùng để trống hoặc nhập toàn khoảng trắng rồi bấm Lưu -> Dùng `.trim()` để loại bỏ và bỏ qua cập nhật.

## 2. Phát hiện và sửa lỗi React Native
- **3.1. Dòng có lỗi:** `<Button title="Tăng" onPress={increase()} />`
- **3.2. Nguyên nhân & Hiện tượng:** Gọi trực tiếp hàm khi render gây vòng lặp vô hạn làm treo ứng dụng.
- **3.3. Cách sửa:** `<Button title="Tăng" onPress={increase} />`
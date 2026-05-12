# Registration Form Implementation

## Tổng quan
Form đăng ký với đầy đủ validation phía client và tích hợp API theo yêu cầu.

## Các tính năng đã implement

### 1. Validation phía Client

#### Email
- **Quy tắc**: Đúng format email (có @ và domain)
- **Thông báo lỗi**: "Email không đúng định dạng"
- **Regex**: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`

#### Password
- **Quy tắc**: Tối thiểu 8 ký tự, phải có ít nhất 1 chữ hoa, 1 chữ số, 1 ký tự đặc biệt
- **Thông báo lỗi**: "Mật khẩu tối thiểu 8 ký tự, gồm chữ hoa và số và ký tự đặc biệt"
- **Regex**: `/^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/`

#### Confirm Password
- **Quy tắc**: Phải khớp với Password
- **Thông báo lỗi**: "Mật khẩu xác nhận không khớp"

#### Full Name
- **Quy tắc**: Không được để trống, chỉ chứa chữ cái và khoảng trắng, tối đa 100 ký tự
- **Thông báo lỗi**: "Họ tên không hợp lệ"
- **Regex**: `/^[a-zA-ZÀ-ỹ\s]+$/` (hỗ trợ tiếng Việt có dấu)

#### Phone Number
- **Quy tắc**: Đúng 10 chữ số, bắt đầu bằng 0
- **Thông báo lỗi**: "Số điện thoại không hợp lệ"
- **Regex**: `/^0\d{9}$/`

#### Validation tổng quát
- **Quy tắc**: Tất cả fields không được để trống khi submit
- **Thông báo lỗi**: "Vui lòng điền đầy đủ thông tin"

### 2. API Integration

#### Endpoint
- **Method**: POST
- **URL**: `/api/register`
- **Content-Type**: `application/json`
- **Base URL**: Lấy từ `REACT_APP_API_BASE_URL` (environment variable)

#### Request Body
```json
{
  "email": "user@example.com",
  "password": "Abcd1234!",
  "fullName": "Dang Cao Khanh D",
  "phone": "0123456789"
}
```

#### Response Handling
- **Success**: Hiển thị thông báo thành công và reset form
- **Error**: Hiển thị thông báo lỗi từ server hoặc lỗi mặc định

## Cấu trúc Files

```
src/
├── components/
│   ├── RegisterForm.js      # Component chính
│   └── RegisterForm.css     # Styling
├── App.js                   # App component đã được cập nhật
└── App.css                  # Global styles
.env                         # Environment variables
.env.example                 # Template cho environment variables
```

## Cách sử dụng

### 1. Cài đặt Environment Variables
Tạo file `.env` trong root directory:
```
REACT_APP_API_BASE_URL=http://localhost:3001
```

### 2. Chạy ứng dụng
```bash
npm start
```

### 3. Test Form
- Truy cập `http://localhost:3000`
- Điền thông tin vào form
- Kiểm tra validation errors
- Submit form để test API integration

## Tính năng UI/UX

### Responsive Design
- Form responsive trên mobile và desktop
- Breakpoint tại 768px

### Real-time Validation
- Errors được clear khi user bắt đầu nhập
- Validation chạy khi submit form

### Loading States
- Button disabled khi đang submit
- Loading animation khi gửi request

### Error Handling
- Hiển thị errors cho từng field
- Thông báo success/error sau khi submit
- Styling khác nhau cho success và error messages

## Customization

### Thay đổi Validation Rules
Chỉnh sửa các function validation trong `RegisterForm.js`:
- `validateEmail()`
- `validatePassword()`
- `validateFullName()`
- `validatePhone()`

### Thay đổi Styling
Chỉnh sửa `RegisterForm.css` để thay đổi giao diện.

### Thay đổi API Endpoint
Cập nhật `REACT_APP_API_BASE_URL` trong file `.env`.

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Dependencies
- React 19.2.6
- Không cần thêm dependencies bên ngoài (sử dụng vanilla React)
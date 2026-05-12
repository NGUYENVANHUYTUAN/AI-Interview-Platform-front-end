# Trang Đăng Nhập & Đăng Ký - Thiết Kế Theo Mẫu

## Tổng quan
Trang đăng nhập và đăng ký được thiết kế theo ảnh mẫu với giao diện đẹp mắt, hiện đại và responsive.

## Tính năng chính

### 🎨 **Thiết kế UI/UX**
- **Background động**: Phong cảnh núi non với hiệu ứng chuyển động
- **Glass morphism**: Form trong suốt với hiệu ứng blur
- **Navigation bar**: Thanh điều hướng với logo, menu và search
- **Responsive design**: Tương thích với mọi thiết bị

### 🔐 **Chức năng Authentication**
- **Đăng nhập (Sign In)**: Email + Password
- **Đăng ký (Sign Up)**: Email + Password + Confirm Password + Full Name + Phone
- **Chuyển đổi mượt mà**: Giữa form đăng nhập và đăng ký
- **Social login**: Nút Facebook và Google (UI only)

### ✅ **Validation đầy đủ**
- **Email**: Format chuẩn với @ và domain
- **Password**: Tối thiểu 8 ký tự, chữ hoa, số, ký tự đặc biệt
- **Confirm Password**: Phải khớp với password
- **Full Name**: Chỉ chữ cái và khoảng trắng, tối đa 100 ký tự
- **Phone**: 10 số, bắt đầu bằng 0
- **Real-time validation**: Lỗi được xóa khi user nhập

### 🎭 **Hiệu ứng Animation**
- **Slide in**: Form xuất hiện mượt mà
- **Shake effect**: Input lỗi rung nhẹ
- **Hover effects**: Button và social icons
- **Loading states**: Hiệu ứng khi submit
- **Fade transitions**: Thông báo lỗi/thành công

## Cấu trúc Files

```
src/
├── components/
│   ├── AuthPage.js          # Component chính
│   ├── LoginForm.js         # Form đăng nhập riêng biệt
│   └── AuthPage.css         # Styling đầy đủ
├── App.js                   # App component
└── App.css                  # Global styles
```

## Thiết kế Background

### 🏔️ **Phong cảnh tự nhiên**
- **Mountains**: Dãy núi với gradient màu xám xanh
- **Trees**: Rừng cây với màu cam vàng (autumn theme)
- **Water**: Mặt nước với hiệu ứng ripple
- **Clouds**: Đám mây trôi với animation

### 🎨 **Color Scheme**
- **Primary**: Blue gradient (#1e3c72 → #2a5298 → #87ceeb)
- **Glass effect**: rgba(255, 255, 255, 0.1) với blur
- **Text**: White với opacity khác nhau
- **Accent**: Blue (#60a5fa) cho links và focus states

## Navigation Bar

### 📱 **Components**
- **Logo**: Circle với chữ "C"
- **Menu**: Home, Service, Contact, About
- **Search**: Input với icon
- **User**: Avatar placeholder

### 🔍 **Features**
- **Glass morphism**: Trong suốt với blur effect
- **Responsive**: Collapse trên mobile
- **Hover effects**: Smooth transitions

## Form Features

### 🎯 **User Experience**
- **Single page**: Chuyển đổi giữa Sign In/Sign Up
- **Clear CTAs**: "Already a member?" / "Don't have an account?"
- **Visual feedback**: Error states, loading states
- **Accessibility**: Proper labels và focus management

### 🔧 **Technical Features**
- **State management**: React hooks
- **Form validation**: Real-time và on-submit
- **API integration**: POST requests với error handling
- **Environment config**: API base URL từ .env

## API Integration

### 📡 **Endpoints**
```javascript
// Đăng nhập
POST /api/login
{
  "email": "user@example.com",
  "password": "password123"
}

// Đăng ký  
POST /api/register
{
  "email": "user@example.com",
  "password": "Abcd1234!",
  "fullName": "Nguyen Van A",
  "phone": "0123456789"
}
```

### 🛡️ **Error Handling**
- **Network errors**: Thông báo lỗi kết nối
- **Validation errors**: Hiển thị từng field
- **Server errors**: Thông báo từ API response
- **Success states**: Confirmation và form reset

## Responsive Design

### 📱 **Breakpoints**
- **Desktop**: > 768px - Full layout
- **Tablet**: ≤ 768px - Stacked navigation
- **Mobile**: ≤ 480px - Compact form

### 🎨 **Adaptations**
- **Navigation**: Vertical stack trên mobile
- **Form**: Smaller padding và width
- **Background**: Simplified animations
- **Typography**: Scaled font sizes

## Cách sử dụng

### 1. **Setup Environment**
```bash
# Tạo file .env
REACT_APP_API_BASE_URL=http://localhost:3001
```

### 2. **Start Development**
```bash
npm start
```

### 3. **Test Features**
- Truy cập `http://localhost:3000`
- Test form validation
- Chuyển đổi giữa Sign In/Sign Up
- Test responsive design

## Customization

### 🎨 **Thay đổi màu sắc**
Chỉnh sửa CSS variables trong `AuthPage.css`:
```css
:root {
  --primary-blue: #3b82f6;
  --glass-bg: rgba(255, 255, 255, 0.1);
  --text-white: rgba(255, 255, 255, 0.9);
}
```

### 🏔️ **Thay đổi background**
Modify các class `.mountains`, `.trees`, `.water`, `.clouds` trong CSS.

### 📱 **Thay đổi layout**
Adjust `.auth-form` dimensions và positioning.

## Browser Support
- ✅ Chrome (latest)
- ✅ Firefox (latest) 
- ✅ Safari (latest)
- ✅ Edge (latest)
- ⚠️ IE11 (limited support)

## Performance
- **CSS animations**: Hardware accelerated
- **Images**: Pure CSS graphics (no image files)
- **Bundle size**: Minimal dependencies
- **Loading**: Fast initial render

## Accessibility
- **Keyboard navigation**: Tab order
- **Screen readers**: Proper labels
- **Color contrast**: WCAG compliant
- **Focus indicators**: Visible focus states
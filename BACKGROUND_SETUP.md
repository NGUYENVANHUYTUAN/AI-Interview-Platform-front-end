# Hướng dẫn thêm ảnh Background

## 🖼️ **Cách 1: Đặt ảnh trong thư mục public (Khuyến nghị)**

### Bước 1: Đặt file ảnh
```
public/
├── img/
│   └── background.png  ← Đặt ảnh ở đây
├── index.html
└── manifest.json
```

### Bước 2: Cập nhật component
Trong `src/components/AuthPage.js`, thêm class `with-image`:
```jsx
return (
  <div className="auth-container with-image">
    {/* ... rest of component */}
  </div>
);
```

### Bước 3: Restart server
```bash
npm start
```

## 🎨 **Cách 2: Import ảnh trực tiếp**

### Bước 1: Đặt ảnh trong src
```
src/
├── assets/
│   └── images/
│       └── background.png  ← Đặt ảnh ở đây
├── components/
└── App.js
```

### Bước 2: Import trong component
```jsx
import backgroundImage from '../assets/images/background.png';

// Trong component
const containerStyle = {
  backgroundImage: `url(${backgroundImage})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat'
};

return (
  <div className="auth-container" style={containerStyle}>
    {/* ... */}
  </div>
);
```

## 🔧 **Hiện tại**

- ✅ **Fallback gradient**: Nếu không có ảnh, sẽ hiển thị gradient đẹp
- ✅ **CSS class ready**: Đã chuẩn bị class `.with-image` 
- ✅ **Thư mục đã tạo**: `public/img/` đã sẵn sàng
- ✅ **Error handling**: Không bị crash nếu thiếu ảnh

## 📝 **Lưu ý**

1. **Tên file**: Phải đặt tên chính xác `background.png`
2. **Định dạng**: Hỗ trợ `.png`, `.jpg`, `.jpeg`, `.webp`
3. **Kích thước**: Khuyến nghị 1920x1080 hoặc cao hơn
4. **Dung lượng**: Nên tối ưu dưới 2MB để load nhanh

## 🚀 **Test**

Sau khi đặt ảnh:
1. Mở `http://localhost:3000`
2. Kiểm tra background có hiển thị ảnh không
3. Nếu không có ảnh, sẽ hiển thị gradient mặc định

## 🎯 **Tùy chỉnh**

Trong `AuthPage.css`, bạn có thể điều chỉnh:
```css
.auth-container.with-image {
  background-size: cover;        /* cover, contain, auto */
  background-position: center;   /* center, top, bottom */
  background-attachment: fixed;  /* fixed, scroll */
}
```
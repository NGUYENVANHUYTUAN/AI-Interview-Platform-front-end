import React, { useState } from 'react';
import LoginForm from './LoginForm';
import './AuthPage.css';

// Import ảnh background
import backgroundImage from '../assets/images/background.png';

const AuthPage = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    fullName: '',
    phone: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  // Validation functions
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password) => {
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;
    return passwordRegex.test(password);
  };

  const validateFullName = (fullName) => {
    const nameRegex = /^[a-zA-ZÀ-ỹ\s]+$/;
    return fullName.length > 0 && fullName.length <= 100 && nameRegex.test(fullName);
  };

  const validatePhone = (phone) => {
    const phoneRegex = /^0\d{9}$/;
    return phoneRegex.test(phone);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Check for empty fields
    const requiredFields = ['email', 'password', 'confirmPassword', 'fullName', 'phone'];

    requiredFields.forEach(field => {
      if (!formData[field].trim()) {
        newErrors[field] = 'Vui lòng điền đầy đủ thông tin';
      }
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return false;
    }

    // Validate email
    if (!validateEmail(formData.email)) {
      newErrors.email = 'Email không đúng định dạng';
    }

    // Validate password
    if (!validatePassword(formData.password)) {
      newErrors.password = 'Mật khẩu tối thiểu 8 ký tự, gồm chữ hoa và số và ký tự đặc biệt';
    }

    // Validate confirm password
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Mật khẩu xác nhận không khớp';
    }

    // Validate full name
    if (!validateFullName(formData.fullName)) {
      newErrors.fullName = 'Họ tên không hợp lệ';
    }

    // Validate phone
    if (!validatePhone(formData.phone)) {
      newErrors.phone = 'Số điện thoại không hợp lệ';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitMessage('');

    try {
      const baseUrl = process.env.REACT_APP_API_BASE_URL || 'http://localhost:3001';
      
      const requestBody = {
        email: formData.email,
        password: formData.password,
        fullName: formData.fullName,
        phone: formData.phone
      };

      const response = await fetch(`${baseUrl}/api/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody)
      });

      if (response.ok) {
        const result = await response.json();
        setSubmitMessage('Đăng ký thành công!');
        // Reset form
        setFormData({
          email: '',
          password: '',
          confirmPassword: '',
          fullName: '',
          phone: ''
        });
      } else {
        const errorData = await response.json();
        setSubmitMessage(`Đăng ký thất bại: ${errorData.message || 'Có lỗi xảy ra'}`);
      }
    } catch (error) {
      console.error('Register error:', error);
      setSubmitMessage('Có lỗi xảy ra khi đăng ký. Vui lòng thử lại.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleToSignUp = () => {
    setIsSignUp(true);
    setErrors({});
    setSubmitMessage('');
  };

  const toggleToSignIn = () => {
    setIsSignUp(false);
    setErrors({});
    setSubmitMessage('');
    setFormData({
      email: '',
      password: '',
      confirmPassword: '',
      fullName: '',
      phone: ''
    });
  };

  return (
    <div 
      className="auth-container"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Background */}
      <div className="background-scene">
        <div className="mountains"></div>
        <div className="trees"></div>
        <div className="water"></div>
        <div className="clouds"></div>
      </div>

      {/* Auth Form */}
      <div className="auth-form-container">
        {!isSignUp ? (
          <LoginForm onToggleToSignUp={toggleToSignUp} />
        ) : (
          <form className="auth-form" onSubmit={handleSubmit}>
            <h2>Sign Up</h2>
            
            <p className="auth-toggle-text">
              Already a member?{' '}
              <span className="auth-toggle-link" onClick={toggleToSignIn}>
                Sign In
              </span>
            </p>

            <div className="form-fields">
              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Email"
                  className={errors.email ? 'error' : ''}
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>

              <div className="form-group">
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="Password"
                  className={errors.password ? 'error' : ''}
                />
                {errors.password && <span className="error-message">{errors.password}</span>}
              </div>

              <div className="form-group">
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  placeholder="Confirm Password"
                  className={errors.confirmPassword ? 'error' : ''}
                />
                {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
              </div>

              <div className="form-group">
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="Full Name"
                  className={errors.fullName ? 'error' : ''}
                  maxLength="100"
                />
                {errors.fullName && <span className="error-message">{errors.fullName}</span>}
              </div>

              <div className="form-group">
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Phone Number"
                  className={errors.phone ? 'error' : ''}
                  maxLength="10"
                />
                {errors.phone && <span className="error-message">{errors.phone}</span>}
              </div>
            </div>

            <button 
              type="submit" 
              className="submit-button"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Signing Up...' : 'Sign Up'}
            </button>

            <div className="social-divider">
              <span>or sign up with</span>
            </div>

            <div className="social-buttons">
              <button type="button" className="social-btn facebook">
                <span className="social-icon">f</span>
              </button>
              <button type="button" className="social-btn google">
                <span className="social-icon">G</span>
              </button>
            </div>

            {submitMessage && (
              <div className={`submit-message ${submitMessage.includes('thành công') ? 'success' : 'error'}`}>
                {submitMessage}
              </div>
            )}
          </form>
        )}
      </div>
    </div>
  );
};

export default AuthPage;
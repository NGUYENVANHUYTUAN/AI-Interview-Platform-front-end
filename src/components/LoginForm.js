import React, { useState } from 'react';
import './AuthPage.css';

const LoginForm = ({ onToggleToSignUp }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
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
    if (!formData.email.trim()) {
      newErrors.email = 'Vui lòng điền email';
    }
    if (!formData.password.trim()) {
      newErrors.password = 'Vui lòng điền mật khẩu';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return false;
    }

    // Validate email
    if (!validateEmail(formData.email)) {
      newErrors.email = 'Email không đúng định dạng';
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
      
      const response = await fetch(`${baseUrl}/api/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password
        })
      });

      if (response.ok) {
        const result = await response.json();
        setSubmitMessage('Đăng nhập thành công!');
        // Reset form
        setFormData({
          email: '',
          password: ''
        });
      } else {
        const errorData = await response.json();
        setSubmitMessage(`Đăng nhập thất bại: ${errorData.message || 'Email hoặc mật khẩu không đúng'}`);
      }
    } catch (error) {
      console.error('Login error:', error);
      setSubmitMessage('Có lỗi xảy ra khi đăng nhập. Vui lòng thử lại.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <h2>Sign In</h2>
      
      <p className="auth-toggle-text">
        Don't have an account?{' '}
        <span className="auth-toggle-link" onClick={onToggleToSignUp}>
          Sign Up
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
      </div>

      <button 
        type="submit" 
        className="submit-button"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Signing In...' : 'Sign In'}
      </button>

      <div className="social-divider">
        <span>or sign in with</span>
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
  );
};

export default LoginForm;
// src/Components/StoreManagerRegister.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import '../Stylesheets/StoreManagerRegister.css';
import logo from '../assets/logo.png';

const StoreManagerRegister = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    storeCode: ''
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = 'Phone must be 10 digits';
    }
    if (!formData.storeCode.trim()) newErrors.storeCode = 'Store code is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const VALID_STORE_CODE = "STORE2025";

    if (!validate()) return;

    if (formData.storeCode === VALID_STORE_CODE) {
      alert("Registration successful!");
      navigate('/manager/login');
    } else {
      alert("Invalid Store Registration Code!");
    }
  };

  return (
    <div className="manager-register-container">
      <div className="register-card fade-in">
        <div className="logo-wrapper">
          <img src={logo} alt="App Logo" />
        </div>
        <h2>Create Manager Account</h2>
        <p className="subtitle">Fill out the form to get started</p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              className={errors.name ? 'error' : ''}
            />
            {errors.name && <span className="error-msg">{errors.name}</span>}
          </div>

          <div className="form-group">
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? 'error' : ''}
            />
            {errors.email && <span className="error-msg">{errors.email}</span>}
          </div>

          <div className="form-group">
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              className={errors.phone ? 'error' : ''}
            />
            {errors.phone && <span className="error-msg">{errors.phone}</span>}
          </div>

          <div className="form-group">
            <input
              type="text"
              name="storeCode"
              placeholder="Store Registration Code"
              value={formData.storeCode}
              onChange={handleChange}
              className={errors.storeCode ? 'error' : ''}
            />
            {errors.storeCode && <span className="error-msg">{errors.storeCode}</span>}
          </div>

          <button type="submit">Register</button>
        </form>

        <p className="bottom-text">
          Already have an account?{' '}
          <Link to="/manager/login" className="link">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default StoreManagerRegister;

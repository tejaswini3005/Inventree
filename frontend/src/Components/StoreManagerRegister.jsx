import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import '../Stylesheets/StoreManagerRegister.css';
import logo from '../assets/logo.png';

const StoreManagerRegister = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    storeName: '',
    storeAddress: '',
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.password.trim()) newErrors.password = 'Password is required';
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Valid email is required';
    }
    if (!/^\d{10}$/.test(formData.phone)) newErrors.phone = 'Phone must be 10 digits';
    if (!formData.storeName.trim()) newErrors.storeName = 'Store name is required';
    if (!formData.storeAddress.trim()) newErrors.storeAddress = 'Store address is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const res = await axios.post('http://localhost:5000/storemanager/register', formData);
      alert(res.data.message);
      navigate('/manager/login');
    } catch (err) {
      alert(err.response?.data?.message || '❌ Registration failed');
    }
  };

  return (
    <div className="manager-register-container">
      <div className="register-card fade-in">
        <div className="logo-wrapper">
          <img src={logo} alt="App Logo" />
        </div>
        <h2>Create Manager Account</h2>
        <form onSubmit={handleSubmit} noValidate>
          {['name', 'email', 'phone', 'password', 'storeName', 'storeAddress'].map((field) => (
            <div className="form-group" key={field}>
              <input
                type={field === 'password' ? 'password' : 'text'}
                name={field}
                placeholder={field.charAt(0).toUpperCase() + field.slice(1).replace(/([A-Z])/g, ' $1')}
                value={formData[field]}
                onChange={handleChange}
                className={errors[field] ? 'error' : ''}
              />
              {errors[field] && <span className="error-msg">{errors[field]}</span>}
            </div>
          ))}
          <button type="submit">Register</button>
        </form>
        <p className="bottom-text">
          Already have an account? <Link to="/manager/login" className="link">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default StoreManagerRegister;


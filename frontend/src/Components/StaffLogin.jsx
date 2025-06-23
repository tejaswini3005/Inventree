// src/Components/StaffLogin.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import '../Stylesheets/StaffLogin.css';
import logo from '../assets/logo.png';
import { Eye, EyeOff } from 'lucide-react';

const StaffLogin = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!form.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!form.password.trim()) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (form.email === 'tejaswinihanwate05@gmail.com' && form.password === 'staff123') {
      alert('Login successful');
      navigate('/staff/dashboard');
    } else {
      alert('Invalid credentials');
    }
  };

  return (
    <div className="staff-login-container">
      <div className="login-card slide-fade-in">
        <div className="logo-wrapper">
          <img src={logo} alt="Globingo Logo" />
        </div>
        <h2>Welcome Back</h2>
        <p className="subtitle">Login to your staff account</p>
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              className={errors.email ? 'error' : ''}
            />
            {errors.email && <span className="error-msg">{errors.email}</span>}
          </div>

          <div className="form-group password-group">
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className={errors.password ? 'error' : ''}
            />
            <span
              className="toggle-password"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </span>
            {errors.password && <span className="error-msg">{errors.password}</span>}
          </div>

          <div className="actions-row">
            <Link to="/forgot-password" className="link">Forgot password?</Link>
          </div>

          <button type="submit">Login</button>
        </form>

        <p className="bottom-text">
          Don’t have an account? <Link to="/staff/register" className="link">Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default StaffLogin;

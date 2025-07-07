import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import '../Stylesheets/StaffLogin.css';
import logo from '../assets/logo.png';
import { Eye, EyeOff } from 'lucide-react';
import axios from 'axios';

const StaffLogin = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!form.username.trim()) {
      newErrors.username = 'Username is required';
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const res = await axios.post("http://localhost:5000/staff/login", form, {
        withCredentials: true,
      });

      alert("Login successful");
      navigate("/staff/dashboard");
    } catch (err) {
      console.error(err);
      alert(
        err.response?.data?.message || "Login failed"
      );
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
              type="text"
              name="username"
              placeholder="Username"
              value={form.username}
              onChange={handleChange}
              className={errors.username ? 'error' : ''}
            />
            {errors.username && <span className="error-msg">{errors.username}</span>}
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

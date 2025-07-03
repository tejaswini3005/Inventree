import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import '../Stylesheets/StoreManagerLogin.css';
import logo from '../assets/logo.png';
import axios from 'axios';
import { Eye, EyeOff } from 'lucide-react';

const StoreManagerLogin = () => {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!credentials.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(credentials.email)) {
      newErrors.email = 'Invalid email';
    }
    if (!credentials.password.trim()) {
      newErrors.password = 'Password is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const res = await axios.post('http://localhost:5000/storemanager/login', credentials, {
        withCredentials: true,
      });

      const data = res.data;

      if (data.redirect) {
        alert("Please complete your store details first ");
        navigate(`/manager/completedetails/${data.id}`);
      } else {
        alert('✅ Login successful');
        navigate('/manager');
      }

    } catch (err) {
      const message = err.response?.data?.message || '❌ Login failed';
      alert(message);
    }
  };

  return (
    <div className="manager-login-container">
      <div className="login-card fade-in">
        <div className="logo-wrapper">
          <img src={logo} alt="App Logo" />
        </div>
        <h2>Welcome Back</h2>
        <p className="subtitle">Store Manager Login</p>
        <form onSubmit={handleLogin} noValidate>
          <div className="form-group">
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={credentials.email}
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
              value={credentials.password}
              onChange={handleChange}
              className={errors.password ? 'error' : ''}
            />
            <span className="toggle-password" onClick={() => setShowPassword((prev) => !prev)}>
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
          Don’t have an account? <Link to="/manager/register" className="link">Sign Up</Link>
        </p>
      </div>
    </div>
  );
};

export default StoreManagerLogin;

import React, { useState } from 'react';
import '../Stylesheets/AdminLogin.css'; 
import logo from '../assets/logo.png';

const ForgotPassword = () => {
    const [role, setRole] = useState('');
    const [identifier, setIdentifier] = useState('');
    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');

    const validate = () => {
        const newErrors = {};
        if (!role) newErrors.role = 'Role is required';
        if (!identifier.trim()) {
            newErrors.identifier = role === 'storemanager' ? 'Email is required' : 'Username is required';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        try {
            const response = await fetch('http://localhost:5000/forgot/forgot-password', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ role, identifier }),
            });

            const data = await response.json();
            if (response.ok) {
                setMessage('Verification email sent. Please check your inbox.');
            } else {
                setMessage(data.message || 'Failed to send verification email');
            }
        } catch (err) {
            console.error(err);
            setMessage('Something went wrong. Try again.');
        }
    };

    return (
        <div className="admin-login-container">
            <div className="login-card fade-in">
                <div className="logo-wrapper">
                    <img src={logo} alt="App Logo" />
                </div>
                <h2>Forgot Password</h2>
                <p className="subtitle">Select role and enter your info</p>

                <form onSubmit={handleSubmit} noValidate>
                    <div className="form-group">
                        <select
                            value={role}
                            onChange={(e) => {
                                setRole(e.target.value);
                                setErrors({});
                            }}
                            className={errors.role ? 'error' : ''}
                        >
                            <option value="">Select Role</option>
                            <option value="admin">Admin</option>
                            <option value="staff">Staff</option>
                            <option value="storemanager">Store Manager</option>
                        </select>
                        {errors.role && <span className="error-msg">{errors.role}</span>}
                    </div>

                    {role && (
                        <div className="form-group">
                            <input
                                type={role === 'storemanager' ? 'email' : 'text'}
                                placeholder={role === 'storemanager' ? 'Enter Email' : 'Enter Username'}
                                value={identifier}
                                onChange={(e) => setIdentifier(e.target.value)}
                                className={errors.identifier ? 'error' : ''}
                            />
                            {errors.identifier && <span className="error-msg">{errors.identifier}</span>}
                        </div>
                    )}

                    <button type="submit">Send Verification Code</button>
                </form>

                {message && <p style={{ marginTop: '15px', color: '#333' }}>{message}</p>}
            </div>
        </div>
    );
};

export default ForgotPassword;

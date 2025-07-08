import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../Stylesheets/AdminLogin.css';

const ResetPassword = () => {
    const { token } = useParams();
    const navigate = useNavigate();
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!password || !confirmPassword) return setError("All fields are required");
        if (password !== confirmPassword) return setError("Passwords do not match");

        try {
            const res = await fetch(`http://localhost:5000/forgot/reset-password/${token}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ password })
            });

            const data = await res.json();
            if (res.ok) {
                setSuccess("Password updated successfully");
                setTimeout(() => navigate('/'), 2000);
            } else {
                setError(data.message || "Reset failed");
            }
        } catch (err) {
            console.error(err);
            setError("Something went wrong");
        }
    };

    return (
        <div className="admin-login-container">
            <div className="login-card fade-in">
                <h2>Reset Password</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <input
                            type="password"
                            placeholder="New Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <input
                            type="password"
                            placeholder="Confirm Password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                        />
                    </div>
                    <button type="submit">Update Password</button>
                    {error && <p className="error-msg">{error}</p>}
                    {success && <p style={{ color: 'green' }}>{success}</p>}
                </form>
            </div>
        </div>
    );
};

export default ResetPassword;

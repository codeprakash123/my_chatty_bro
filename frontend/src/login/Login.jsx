import axios from 'axios';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import { IoEyeOutline, IoEyeOffOutline } from 'react-icons/io5';

const Login = () => {
    const navigate = useNavigate();
    const { setAuthUser } = useAuth();
    const [userInput, setUserInput] = useState({});
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handelInput = (e) => {
        setUserInput({
            ...userInput, [e.target.id]: e.target.value
        });
    };

    const handelSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const login = await axios.post(`/api/auth/login`, userInput);
            const data = login.data;
            if (data.success === false) {
                setLoading(false);
                toast.error(data.message);
                return;
            }
            toast.success(data.message || 'Login successful!');
            localStorage.setItem('chatapp', JSON.stringify(data));
            setAuthUser(data);
            setLoading(false);
            navigate('/');
        } catch (error) {
            setLoading(false);
            toast.error(error?.response?.data?.message || 'Login failed. Please try again.');
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                {/* Header */}
                <div className="auth-header">
                    <div className="auth-logo">
                        <span>💬</span>
                    </div>
                    <h1 className="auth-title">Welcome Back</h1>
                    <p className="auth-subtitle">Sign in to continue to Chattrix</p>
                </div>

                {/* Form */}
                <form onSubmit={handelSubmit} className="auth-form">
                    <div className="auth-field">
                        <label className="auth-label" htmlFor="email">Email</label>
                        <input
                            id="email"
                            type="email"
                            onChange={handelInput}
                            placeholder="Enter your email"
                            required
                            className="auth-input"
                            autoComplete="email"
                        />
                    </div>

                    <div className="auth-field">
                        <label className="auth-label" htmlFor="password">Password</label>
                        <div className="password-wrapper">
                            <input
                                id="password"
                                type={showPassword ? 'text' : 'password'}
                                onChange={handelInput}
                                placeholder="Enter your password"
                                required
                                className="auth-input"
                                style={{ paddingRight: '36px' }}
                                autoComplete="current-password"
                            />
                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                                tabIndex={-1}
                            >
                                {showPassword ? <IoEyeOffOutline /> : <IoEyeOutline />}
                            </button>
                        </div>
                    </div>

                    <button type="submit" className="auth-btn" disabled={loading}>
                        {loading && <div className="wa-spinner-sm" style={{ borderTopColor: 'white', borderColor: 'rgba(255,255,255,0.3)' }}></div>}
                        {loading ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>

                {/* Footer Link */}
                <div className="auth-link">
                    Don't have an account?{' '}
                    <Link to="/register">Create one</Link>
                </div>
            </div>

            {/* Footer branding */}
            <div style={{ marginTop: '20px', textAlign: 'center' }}>
                <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)' }}>
                    🔒 End-to-end encrypted messaging
                </p>
            </div>
        </div>
    );
};

export default Login;
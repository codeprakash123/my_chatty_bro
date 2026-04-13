import axios from 'axios';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import { IoEyeOutline, IoEyeOffOutline, IoMaleSharp, IoFemaleSharp } from 'react-icons/io5';

const Register = () => {
    const navigate = useNavigate();
    const { setAuthUser } = useAuth();
    const [loading, setLoading] = useState(false);
    const [inputData, setInputData] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handelInput = (e) => {
        setInputData({
            ...inputData, [e.target.id]: e.target.value
        });
    };

    const selectGender = (gender) => {
        setInputData((prev) => ({
            ...prev, gender: gender === inputData.gender ? '' : gender
        }));
    };

    const handelSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        if (!inputData.gender) {
            setLoading(false);
            return toast.error('Please select your gender');
        }

        if (inputData.password !== inputData.confpassword) {
            setLoading(false);
            return toast.error("Passwords don't match");
        }

        if (inputData.password.length < 6) {
            setLoading(false);
            return toast.error('Password must be at least 6 characters');
        }

        try {
            const register = await axios.post(`/api/auth/register`, inputData);
            const data = register.data;
            if (data.success === false) {
                setLoading(false);
                toast.error(data.message);
                return;
            }
            toast.success('Account created successfully!');
            localStorage.setItem('chatapp', JSON.stringify(data));
            setAuthUser(data);
            setLoading(false);
            navigate('/login');
        } catch (error) {
            setLoading(false);
            toast.error(error?.response?.data?.message || 'Registration failed. Please try again.');
        }
    };

    // Password strength indicator
    const getPasswordStrength = () => {
        const pass = inputData.password || '';
        if (pass.length === 0) return { width: '0%', color: 'transparent', label: '' };
        if (pass.length < 4) return { width: '25%', color: '#ea4335', label: 'Weak' };
        if (pass.length < 6) return { width: '50%', color: '#fbbc04', label: 'Fair' };
        if (pass.length < 8) return { width: '75%', color: '#34a853', label: 'Good' };
        return { width: '100%', color: 'var(--wa-green)', label: 'Strong' };
    };

    const strength = getPasswordStrength();

    return (
        <div className="auth-container">
            <div className="auth-card">
                {/* Header */}
                <div className="auth-header">
                    <div className="auth-logo">
                        <span>💬</span>
                    </div>
                    <h1 className="auth-title">Create Account</h1>
                    <p className="auth-subtitle">Join Chattrix and start messaging</p>
                </div>

                {/* Form */}
                <form onSubmit={handelSubmit} className="auth-form">
                    <div className="auth-field">
                        <label className="auth-label" htmlFor="fullname">Full Name</label>
                        <input
                            id="fullname"
                            type="text"
                            onChange={handelInput}
                            placeholder="Enter your full name"
                            required
                            className="auth-input"
                        />
                    </div>

                    <div className="auth-field">
                        <label className="auth-label" htmlFor="username">Username</label>
                        <input
                            id="username"
                            type="text"
                            onChange={handelInput}
                            placeholder="Choose a username"
                            required
                            className="auth-input"
                        />
                    </div>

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
                                placeholder="At least 6 characters"
                                required
                                className="auth-input"
                                style={{ paddingRight: '36px' }}
                                autoComplete="new-password"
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
                        {/* Password strength bar */}
                        {inputData.password && (
                            <div style={{ marginTop: '6px' }}>
                                <div style={{ 
                                    height: '3px', 
                                    backgroundColor: 'var(--wa-border)', 
                                    borderRadius: '3px',
                                    overflow: 'hidden'
                                }}>
                                    <div style={{ 
                                        height: '100%', 
                                        width: strength.width, 
                                        backgroundColor: strength.color,
                                        transition: 'all 0.3s ease',
                                        borderRadius: '3px'
                                    }} />
                                </div>
                                <span style={{ fontSize: '11px', color: strength.color, marginTop: '2px', display: 'block' }}>
                                    {strength.label}
                                </span>
                            </div>
                        )}
                    </div>

                    <div className="auth-field">
                        <label className="auth-label" htmlFor="confpassword">Confirm Password</label>
                        <div className="password-wrapper">
                            <input
                                id="confpassword"
                                type={showConfirmPassword ? 'text' : 'password'}
                                onChange={handelInput}
                                placeholder="Confirm your password"
                                required
                                className="auth-input"
                                style={{ paddingRight: '36px' }}
                                autoComplete="new-password"
                            />
                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                tabIndex={-1}
                            >
                                {showConfirmPassword ? <IoEyeOffOutline /> : <IoEyeOutline />}
                            </button>
                        </div>
                    </div>

                    {/* Gender Selection */}
                    <div className="auth-field">
                        <label className="auth-label">Gender</label>
                        <div className="gender-selector">
                            <div
                                className={`gender-option ${inputData.gender === 'male' ? 'active' : ''}`}
                                onClick={() => selectGender('male')}
                            >
                                <IoMaleSharp size={18} />
                                Male
                            </div>
                            <div
                                className={`gender-option ${inputData.gender === 'female' ? 'active' : ''}`}
                                onClick={() => selectGender('female')}
                            >
                                <IoFemaleSharp size={18} />
                                Female
                            </div>
                        </div>
                    </div>

                    {/* Avatar Preview */}
                    {inputData.username && inputData.gender && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', animation: 'fadeIn 0.3s ease' }}>
                            <img
                                src={`https://avatar.iran.liara.run/public/${inputData.gender === 'male' ? 'boy' : 'girl'}?username=${inputData.username}`}
                                alt="Avatar preview"
                                style={{ 
                                    width: '48px', 
                                    height: '48px', 
                                    borderRadius: '50%',
                                    border: '2px solid var(--wa-green)'
                                }}
                            />
                            <span style={{ fontSize: '13px', color: 'var(--wa-text-secondary)' }}>
                                Your profile avatar
                            </span>
                        </div>
                    )}

                    <button type="submit" className="auth-btn" disabled={loading}>
                        {loading && <div className="wa-spinner-sm" style={{ borderTopColor: 'white', borderColor: 'rgba(255,255,255,0.3)' }}></div>}
                        {loading ? 'Creating account...' : 'Create Account'}
                    </button>
                </form>

                {/* Footer Link */}
                <div className="auth-link">
                    Already have an account?{' '}
                    <Link to="/login">Sign in</Link>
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

export default Register;
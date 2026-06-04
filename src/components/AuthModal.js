import React, { useState } from 'react';
import './AuthModal.css';

const AuthModal = ({ isOpen, onClose }) => {
    const [isLogin, setIsLogin] = useState(true);

    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="auth-modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="close-modal auth-close" onClick={onClose}>&times;</button>
                
                <div className="auth-header">
                    <h2 
                        className={`auth-tab ${isLogin ? 'active-tab' : ''}`} 
                        onClick={() => setIsLogin(true)}
                    >
                        Sign In
                    </h2>
                    <h2 
                        className={`auth-tab ${!isLogin ? 'active-tab' : ''}`} 
                        onClick={() => setIsLogin(false)}
                    >
                        Join
                    </h2>
                </div>

                <div className="auth-body">
                    {isLogin ? (
                        <form className="auth-form" onSubmit={(e) => e.preventDefault()}>
                            <div className="form-group">
                                <label>Email Address *</label>
                                <input type="email" placeholder="Enter your email" required />
                            </div>
                            <div className="form-group">
                                <label>Password *</label>
                                <input type="password" placeholder="Enter your password" required />
                            </div>
                            <div className="auth-actions">
                                <a href="#forgot" className="forgot-password">Forgot password?</a>
                            </div>
                            <button type="submit" className="auth-submit-btn">Sign In</button>
                        </form>
                    ) : (
                        <form className="auth-form" onSubmit={(e) => e.preventDefault()}>
                            <div className="form-group">
                                <label>Full Name *</label>
                                <input type="text" placeholder="Enter your name" required />
                            </div>
                            <div className="form-group">
                                <label>Email Address *</label>
                                <input type="email" placeholder="Enter your email" required />
                            </div>
                            <div className="form-group">
                                <label>Password *</label>
                                <input type="password" placeholder="Create a password" required />
                            </div>
                            <button type="submit" className="auth-submit-btn">Create Account</button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AuthModal;

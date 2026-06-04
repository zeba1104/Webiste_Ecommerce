import React from 'react';
import './Footer.css'; // Or define styles in App.css

const Footer = () => {
    return (
        <footer className="footer-section">
            <div className="footer-container">
                <div className="footer-column">
                    <h3>Elegance Apparel</h3>
                    <p>Elevating your everyday style with premium quality clothing for men and women.</p>
                </div>
                <div className="footer-column">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><a href="#home">Home</a></li>
                        <li><a href="#shop">Shop All</a></li>
                        <li><a href="#about">About Us</a></li>
                        <li><a href="#contact">Contact Us</a></li>
                    </ul>
                </div>
                <div className="footer-column">
                    <h3>Customer Service</h3>
                    <ul>
                        <li><a href="#faq">FAQ</a></li>
                        <li><a href="#returns">Returns & Exchanges</a></li>
                        <li><a href="#shipping">Shipping Info</a></li>
                        <li><a href="#size-guide">Size Guide</a></li>
                    </ul>
                </div>
                <div className="footer-column">
                    <h3>Newsletter</h3>
                    <p>Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
                    <div className="subscribe-form">
                        <input type="email" placeholder="Enter your email" />
                        <button>Subscribe</button>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; 2026 Elegance Apparel. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;

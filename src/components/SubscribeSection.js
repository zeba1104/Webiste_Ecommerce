import React from 'react';
import './SubscribeSection.css';

const SubscribeSection = () => {
    return (
        <section className="subscribe-section">
            <div className="subscribe-container">
                <div className="subscribe-content">
                    <h2>Join The List</h2>
                    <p>Unlock exclusive access to our latest collections, pre-sales, and styling inspiration.</p>
                    <form className="subscribe-form-large" onSubmit={(e) => e.preventDefault()}>
                        <input type="email" placeholder="Enter your email address" required />
                        <button type="submit">Subscribe</button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default SubscribeSection;

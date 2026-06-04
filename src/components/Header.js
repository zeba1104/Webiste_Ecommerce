// src/components/Header.js

import React, { useContext, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping, faHeart, faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { itemContext } from "../context/ItemContext";
import AuthModal from "./AuthModal";
import WishlistModal from "./WishlistModal";
import CartModal from "./CartModal";

const Header = () => {
    const { itemsInCart, wishlist, searchQuery, setSearchQuery } = useContext(itemContext);
    const wishlistCount = wishlist?.length || 0;
    const [isAuthOpen, setIsAuthOpen] = useState(false);
    const [isWishlistOpen, setIsWishlistOpen] = useState(false);
    const [isCartOpen, setIsCartOpen] = useState(false);

    return (
        <>
        <header className="header-container">
            {/* Top Utility Bar */}
            <div className="top-bar">
                <div className="top-links">
                    <a href="#signin" onClick={(e) => { e.preventDefault(); setIsAuthOpen(true); }}>Sign In / Join</a>
                    <a href="#customer-care">Customer Care</a>
                    <a href="#luxe" className="luxe-btn">Visit LUXE</a>
                </div>
            </div>

            {/* Main Header */}
            <div className="main-header">
                <div className="logo-section">
                    <h1>ELEGANCE</h1>
                </div>
                
                <nav className="main-nav">
                    <a href="#men">MEN</a>
                    <a href="#women">WOMEN</a>
                    <a href="#kids">KIDS</a>
                </nav>

                <div className="header-actions">
                    <div className="search-bar">
                        <input 
                            type="text" 
                            placeholder="Search Elegance" 
                            value={searchQuery}
                            onChange={(e) => {
                                setSearchQuery(e.target.value);
                                // Scroll to the products section so the user sees the live filtering
                                const productSection = document.querySelector('.prdt-list');
                                if (productSection) {
                                    productSection.scrollIntoView({ behavior: 'smooth' });
                                }
                            }}
                        />
                        <button 
                            className="search-btn"
                            onClick={() => {
                                const productSection = document.querySelector('.prdt-list');
                                if (productSection) {
                                    productSection.scrollIntoView({ behavior: 'smooth' });
                                }
                            }}
                        >
                            <FontAwesomeIcon icon={faMagnifyingGlass} />
                        </button>
                    </div>
                    
                    <div className="cart-num icon-btn" onClick={() => setIsWishlistOpen(true)}>
                        {wishlistCount > 0 && <div className="cart-items">{wishlistCount}</div>}
                        <FontAwesomeIcon icon={faHeart} size="lg" />
                    </div>

                    <div className="cart-num icon-btn" onClick={() => setIsCartOpen(true)}>
                        <div className="cart-items">{itemsInCart}</div>
                        <FontAwesomeIcon icon={faCartShopping} size="lg" />
                    </div>
                </div>
            </div>
        </header>
        
        <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
        <WishlistModal isOpen={isWishlistOpen} onClose={() => setIsWishlistOpen(false)} />
        <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        </>
    );
};

export default Header;
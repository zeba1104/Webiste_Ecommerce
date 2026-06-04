import React, { useContext } from 'react';
import { itemContext } from '../context/ItemContext';
import ProductItem from './ProductItem';
import './WishlistModal.css';

const WishlistModal = ({ isOpen, onClose }) => {
    const { wishlist } = useContext(itemContext);

    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="wishlist-modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="close-modal auth-close" onClick={onClose}>&times;</button>
                
                <div className="wishlist-header">
                    <h2>Your Wishlist</h2>
                    <p>{wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} saved</p>
                </div>

                <div className="wishlist-body">
                    {wishlist.length === 0 ? (
                        <div className="empty-wishlist">
                            <p>Your wishlist is currently empty.</p>
                            <button className="continue-shopping-btn" onClick={onClose}>Continue Shopping</button>
                        </div>
                    ) : (
                        <div className="wishlist-grid">
                            {wishlist.map((product) => (
                                <div key={product._id} className="wishlist-item-wrapper">
                                    <ProductItem product={product} />
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default WishlistModal;

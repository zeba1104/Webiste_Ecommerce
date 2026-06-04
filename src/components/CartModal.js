import React, { useContext } from 'react';
import { itemContext } from '../context/ItemContext';
import './CartModal.css';

const CartModal = ({ isOpen, onClose }) => {
    const { cart, removeFromCart, totalPrice, itemsInCart } = useContext(itemContext);

    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="cart-modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="close-modal auth-close" onClick={onClose}>&times;</button>
                
                <div className="cart-header">
                    <h2>Shopping Bag</h2>
                    <p>{itemsInCart} {itemsInCart === 1 ? 'item' : 'items'}</p>
                </div>

                <div className="cart-body">
                    {cart.length === 0 ? (
                        <div className="empty-cart">
                            <p>Your shopping bag is empty.</p>
                            <button className="continue-shopping-btn" onClick={onClose}>Continue Shopping</button>
                        </div>
                    ) : (
                        <div className="cart-items-list">
                            {cart.map((product, index) => (
                                <div key={`${product._id}-${index}`} className="cart-item-row">
                                    <div className="cart-item-image">
                                        <img 
                                            src={product.image || "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=600&auto=format&fit=crop"} 
                                            alt={product.title || product.name} 
                                        />
                                    </div>
                                    <div className="cart-item-details">
                                        <h4>{product.title || product.name}</h4>
                                        <p className="cart-item-category">{product.category}</p>
                                        <p className="cart-item-price">₹ {product.price}</p>
                                    </div>
                                    <button 
                                        className="remove-cart-item" 
                                        onClick={() => removeFromCart(product)}
                                    >
                                        Remove
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {cart.length > 0 && (
                    <div className="cart-footer">
                        <div className="cart-total">
                            <span>Subtotal</span>
                            <span>₹ {totalPrice}</span>
                        </div>
                        <button className="checkout-btn">Proceed to Checkout</button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CartModal;

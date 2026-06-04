// client/src/components/ProductItem.js

import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { itemContext } from "../context/ItemContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart } from "@fortawesome/free-solid-svg-icons";

const ProductItem = ({ product }) => {
    const { addToCart, wishlist, toggleWishlist } = useContext(itemContext);
    const navigate = useNavigate();

    const isWishlisted = wishlist?.some((item) => item._id === product._id);

    const handleWishlistClick = (e) => {
        e.stopPropagation();
        toggleWishlist(product);
    };

    const handleAddToCart = (product, e) => {
        if (e) e.stopPropagation();
        addToCart(product);
    };

    const goToProductPage = () => {
        navigate(`/product/${product._id}`);
    };

    return (
        <div className="product-card" onClick={goToProductPage}>
            <div 
                className={`wishlist-icon ${isWishlisted ? "active" : ""}`} 
                onClick={handleWishlistClick}
            >
                <FontAwesomeIcon icon={faHeart} />
            </div>
            <img
                className="product-image"
                src={product.image || "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=600&auto=format&fit=crop"}
                alt={product.title || product.name}
            />

            <div className="product-details">
                <h3>{product.title || product.name}</h3>
                <p>{product.description}</p>
                <p>₹ {product.price}</p>
                <p style={{ textTransform: "uppercase", fontSize: "0.8rem", color: "var(--text-secondary)" }}>{product.category}</p>

                <div className="card-actions">
                    <button className="add-btn" onClick={(e) => handleAddToCart(product, e)}>
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductItem;
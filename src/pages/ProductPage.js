import React, { useContext, useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { itemContext } from '../context/ItemContext';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart, faShieldHalved, faTruckFast, faArrowRotateLeft, faAward } from "@fortawesome/free-solid-svg-icons";
import './ProductPage.css';

const ProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart, wishlist, toggleWishlist } = useContext(itemContext);
  
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([
    { id: 1, author: "John Doe", rating: 5, text: "Excellent product! Highly recommended." },
    { id: 2, author: "Jane Smith", rating: 4, text: "Very good quality, but delivery took a bit long." }
  ]);
  
  const [newReview, setNewReview] = useState({ author: '', rating: 5, text: '' });

  useEffect(() => {
    // Scroll to top when page loads
    window.scrollTo(0, 0);
    
    if (products && products.length > 0) {
      const found = products.find(p => p._id === id);
      setProduct(found);
    }
  }, [id, products]);

  if (!products || products.length === 0) {
    return <div className="product-page"><h2 style={{ textAlign: "center", padding: "4rem 0" }}>Loading product details...</h2></div>;
  }

  if (!product) {
    return (
      <div className="product-page">
        <h2 style={{ textAlign: "center", padding: "4rem 0" }}>Product not found</h2>
        <div style={{ textAlign: "center" }}>
          <button className="product-page-add-btn" onClick={() => navigate('/')}>Back to Home</button>
        </div>
      </div>
    );
  }

  const isWishlisted = wishlist?.some((item) => item._id === product._id);

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!newReview.author || !newReview.text) return;
    
    const review = {
      id: Date.now(),
      ...newReview
    };
    
    setReviews([review, ...reviews]);
    setNewReview({ author: '', rating: 5, text: '' });
  };

  return (
    <div className="product-page">
      <div className="product-page-container">
        <div className="product-page-left">
          <img 
            src={product.image || "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=600&auto=format&fit=crop"} 
            alt={product.title || product.name} 
          />
        </div>
        
        <div className="product-page-right">
          <p className="product-page-category">{product.category}</p>
          <h1 className="product-page-title">{product.title || product.name}</h1>
          <p className="product-page-price">₹ {product.price}</p>
          
          <p className="product-page-desc">{product.description}</p>
          
          <div className="product-page-actions">
            <button className="product-page-add-btn" onClick={() => addToCart(product)}>
              Add to Cart
            </button>
            <button 
              className={`product-page-wishlist ${isWishlisted ? 'active' : ''}`}
              onClick={() => toggleWishlist(product)}
            >
              <FontAwesomeIcon icon={faHeart} />
            </button>
          </div>
          
          <div className="product-features">
            <div className="feature-item">
              <div className="feature-icon"><FontAwesomeIcon icon={faAward} /></div>
              <span>Premium Quality Materials</span>
            </div>
            <div className="feature-item">
              <div className="feature-icon"><FontAwesomeIcon icon={faTruckFast} /></div>
              <span>Free Delivery on all orders</span>
            </div>
            <div className="feature-item">
              <div className="feature-icon"><FontAwesomeIcon icon={faArrowRotateLeft} /></div>
              <span>30-Day Easy Returns</span>
            </div>
            <div className="feature-item">
              <div className="feature-icon"><FontAwesomeIcon icon={faShieldHalved} /></div>
              <span>100% Secure Checkout</span>
            </div>
          </div>
        </div>
      </div>

      <div className="reviews-section">
        <h3>Customer Reviews</h3>
        
        <div className="reviews-list">
          {reviews.length === 0 ? (
            <p>No reviews yet. Be the first to review this product!</p>
          ) : (
            reviews.map(review => (
              <div key={review.id} className="review-item">
                <div className="review-header">
                  <span className="review-author">{review.author}</span>
                  <span className="review-rating">
                    {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
                  </span>
                </div>
                <p className="review-text">{review.text}</p>
              </div>
            ))
          )}
        </div>

        <div className="add-review-form">
          <h4>Write a Review</h4>
          <form onSubmit={handleReviewSubmit}>
            <div className="form-group">
              <label>Name</label>
              <input 
                type="text" 
                value={newReview.author}
                onChange={(e) => setNewReview({...newReview, author: e.target.value})}
                placeholder="Enter your name"
                required
              />
            </div>
            
            <div className="form-group">
              <label>Rating</label>
              <select 
                value={newReview.rating}
                onChange={(e) => setNewReview({...newReview, rating: Number(e.target.value)})}
              >
                <option value={5}>5 - Excellent</option>
                <option value={4}>4 - Very Good</option>
                <option value={3}>3 - Good</option>
                <option value={2}>2 - Fair</option>
                <option value={1}>1 - Poor</option>
              </select>
            </div>
            
            <div className="form-group">
              <label>Review</label>
              <textarea 
                value={newReview.text}
                onChange={(e) => setNewReview({...newReview, text: e.target.value})}
                placeholder="Share your thoughts about this product..."
                required
              ></textarea>
            </div>
            
            <button type="submit" className="submit-review-btn">Submit Review</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;

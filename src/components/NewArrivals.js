import React, { useContext } from 'react';
import { itemContext } from '../context/ItemContext';
import ProductItem from './ProductItem';
import './NewArrivals.css';

const NewArrivals = () => {
    const { products } = useContext(itemContext);
    
    // Take the last 4 products to act as "New Arrivals"
    const newArrivals = products ? [...products].reverse().slice(0, 4) : [];

    return (
        <section className="new-arrivals-section">
            <div className="new-arrivals-header">
                <h2 className="section-title">New Arrivals</h2>
                <p>Curated pieces defining the mood of the season.</p>
            </div>
            
            <div className="new-arrivals-layout">
                {/* Editorial Feature Image */}
                <div className="na-feature">
                    <img src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=800&auto=format&fit=crop" alt="Editorial Fashion" />
                    <div className="na-feature-overlay">
                        <h3>The Fall Collection</h3>
                        <button className="na-shop-btn">Shop The Look</button>
                    </div>
                </div>

                {/* Right side product grid */}
                <div className="na-products">
                    {newArrivals.map((product) => (
                        <div key={product._id} className="na-product-wrapper">
                            <ProductItem product={product} />
                        </div>
                    ))}
                </div>
            </div>
            
            <div className="show-more-container">
                <button className="show-more-btn">Explore Full Collection</button>
            </div>
        </section>
    );
};

export default NewArrivals;

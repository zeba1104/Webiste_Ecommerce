// client/src/components/ProductList.js

import React, { useContext, useEffect, useState } from "react";
import ProductItem from "./ProductItem";
import { itemContext } from "../context/ItemContext";

const ProductList = () => {
    const { products, searchQuery } = useContext(itemContext);
    // Keep a local state for sorted products
    const [sortedProducts, setSortedProducts] = useState([...products]);
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const [selectedType, setSelectedType] = useState("all");
    const [sortOrder, setSortOrder] = useState("");

    useEffect(() => {
        let filtered = [...products];

        if (searchQuery && searchQuery.trim() !== "") {
            const query = searchQuery.toLowerCase();
            filtered = filtered.filter((product) => 
                (product.title || product.name || "").toLowerCase().includes(query) ||
                (product.category || "").toLowerCase().includes(query) ||
                (product.description || "").toLowerCase().includes(query)
            );
        }

        if (minPrice !== "") {
            filtered = filtered.filter((product) => product.price >= Number(minPrice));
        }
        if (maxPrice !== "") {
            filtered = filtered.filter((product) => product.price <= Number(maxPrice));
        }
        if (selectedType !== "all") {
            filtered = filtered.filter((product) => product.category === selectedType);
        }
        if (sortOrder === "asc") {
            filtered = filtered.sort((a, b) => a.price - b.price);
        }

        setSortedProducts(filtered);
    }, [products, minPrice, maxPrice, selectedType, sortOrder, searchQuery]);

    const handleClear = () => {
        setMinPrice("");
        setMaxPrice("");
        setSelectedType("all");
        setSortOrder("");
    };

    return (
        <div className="prdt-list">
            <h2 className="section-title">Our Collection</h2>
            
            <div className="filter-bar">
                <div className="filter-item">
                    <span className="filter-label">Sort</span>
                    <select 
                        className="filter-input" 
                        value={sortOrder} 
                        onChange={(e) => setSortOrder(e.target.value)}
                    >
                        <option value="">Default</option>
                        <option value="asc">Price: Low to High</option>
                    </select>
                </div>
                
                <div className="filter-item price-filter">
                    <span className="filter-label">Price Range</span>
                    <div className="price-inputs">
                        <input
                            type="number"
                            placeholder="Min"
                            value={minPrice}
                            onChange={(e) => setMinPrice(e.target.value)}
                            className="filter-input"
                        />
                        <span className="price-separator">-</span>
                        <input
                            type="number"
                            placeholder="Max"
                            value={maxPrice}
                            onChange={(e) => setMaxPrice(e.target.value)}
                            className="filter-input"
                        />
                    </div>
                </div>
                
                <div className="filter-item">
                    <span className="filter-label">Category</span>
                    <select
                        className="filter-input"
                        value={selectedType}
                        onChange={(e) => setSelectedType(e.target.value)}
                    >
                        <option value="all">All Categories</option>
                        <option value="Men">Men</option>
                        <option value="Women">Women</option>
                        <option value="Kids">Kids</option>
                    </select>
                </div>

                <div className="filter-item filter-actions">
                    <button className="clear-filter-btn" onClick={handleClear}>Clear Filters</button>
                </div>
            </div>

            <ul className="item-card">
                {sortedProducts.map((product) => (
                    <ProductItem key={product._id} product={product} />
                ))}
            </ul>
            <div className="buy-now-btn">Buy Now</div>
        </div>
    );
};

export default ProductList;
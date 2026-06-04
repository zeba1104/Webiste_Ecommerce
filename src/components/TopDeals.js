import React, { useContext } from "react";
import ProductItem from "./ProductItem";
import { itemContext } from "../context/ItemContext";

const TopDeals = () => {
    const { products } = useContext(itemContext);
    
    // Get the first 3 products to display as top deals
    const deals = products.slice(0, 3);

    return (
        <div className="top-deals-container">
            <ul className="item-card">
                {deals.map((product) => (
                    <ProductItem key={product._id} product={product} />
                ))}
            </ul>
        </div>
    );
};

export default TopDeals;

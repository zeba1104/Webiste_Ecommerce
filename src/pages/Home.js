import React from 'react';
import ProductList from '../components/ProductList';
import TopDeals from '../components/TopDeals';
import HeroSlider from '../components/HeroSlider';
import NewArrivals from '../components/NewArrivals';
import ReelsSection from '../components/ReelsSection';
import SubscribeSection from '../components/SubscribeSection';

const Home = () => {
  return (
    <>
      <HeroSlider />
      <NewArrivals />
      <section className="categories-section">
        <h2 className="section-title">Shop by Category</h2>
        <div className="category-cards">
          <div className="category-card cat-men">
            <h3>Men's Clothing</h3>
          </div>
          <div className="category-card cat-women">
            <h3>Women's Clothing</h3>
          </div>
          <div className="category-card cat-kids">
            <h3>Kids Clothing</h3>
          </div>
        </div>
      </section>

      <section className="top-deals-section">
        <h2 className="section-title">Top Deals of the Week</h2>
        <p style={{ textAlign: "center", color: "var(--text-secondary)", marginBottom: "2rem" }}>Grab them before they're gone!</p>
        <TopDeals />
      </section>

      <section style={{ margin: "4rem 0" }}>
        <ProductList />
      </section>

      <ReelsSection />
      <SubscribeSection />
    </>
  );
};

export default Home;

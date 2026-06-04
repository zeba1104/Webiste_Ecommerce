import React, { useState, useEffect } from 'react';
import './HeroSlider.css';

const slides = [
    {
        id: 1,
        image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=1600&auto=format&fit=crop",
        title: "Summer Collection 2026",
        subtitle: "Discover the latest trends in men's and women's fashion."
    },
    {
        id: 2,
        image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1600&auto=format&fit=crop",
        title: "Exclusive Elegance",
        subtitle: "Premium fabrics and tailored fits for the modern wardrobe."
    },
    {
        id: 3,
        image: "https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=1600&auto=format&fit=crop",
        title: "Winter Pre-Sale",
        subtitle: "Up to 40% off on outerwear and cozy essentials."
    }
];

const HeroSlider = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
        }, 5000); // Change slide every 5 seconds
        return () => clearInterval(interval);
    }, []);

    const nextSlide = () => setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

    return (
        <section className="hero-slider-section">
            {slides.map((slide, index) => (
                <div 
                    key={slide.id} 
                    className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
                    style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${slide.image})` }}
                >
                    <div className="hero-content">
                        <h2>{slide.title}</h2>
                        <p>{slide.subtitle}</p>
                        <button className="shop-now-btn">Shop Now</button>
                    </div>
                </div>
            ))}
            
            <button className="slider-btn prev" onClick={prevSlide}>&#10094;</button>
            <button className="slider-btn next" onClick={nextSlide}>&#10095;</button>

            <div className="slider-dots">
                {slides.map((_, index) => (
                    <span 
                        key={index} 
                        className={`dot ${index === currentSlide ? 'active-dot' : ''}`}
                        onClick={() => setCurrentSlide(index)}
                    ></span>
                ))}
            </div>
        </section>
    );
};

export default HeroSlider;

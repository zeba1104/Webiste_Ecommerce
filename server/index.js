const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const products = [
    {
        _id: "1",
        name: "Classic Midnight Suit",
        price: 12500,
        category: "Men",
        description: "A meticulously tailored two-piece suit for the ultimate sophisticated look.",
        image: "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?q=80&w=800&auto=format&fit=crop"
    },
    {
        _id: "2",
        name: "Silk Evening Gown",
        price: 8500,
        category: "Women",
        description: "An elegant, flowing silk gown designed for high-end events.",
        image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=800&auto=format&fit=crop"
    },
    {
        _id: "3",
        name: "Premium Leather Jacket",
        price: 6500,
        category: "Men",
        description: "Genuine Italian leather jacket with a modern, edgy silhouette.",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&auto=format&fit=crop"
    },
    {
        _id: "4",
        name: "Camel Trench Coat",
        price: 7200,
        category: "Women",
        description: "A timeless, weather-resistant trench coat perfect for any luxury wardrobe.",
        image: "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?q=80&w=800&auto=format&fit=crop"
    },
    {
        _id: "5",
        name: "Kids Stylized Overcoat",
        price: 3400,
        category: "Kids",
        description: "A miniature tailored overcoat designed to keep your little ones looking sharp.",
        image: "https://images.unsplash.com/photo-1519241047957-be31d7379a5d?q=80&w=800&auto=format&fit=crop"
    },
    {
        _id: "6",
        name: "Designer Handbag",
        price: 15000,
        category: "Women",
        description: "A luxury statement piece crafted from premium materials.",
        image: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=800&auto=format&fit=crop"
    },
    {
        _id: "7",
        name: "Men's Urban Streetwear",
        price: 4500,
        category: "Men",
        description: "Comfortable, premium streetwear designed for modern city life.",
        image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=800&auto=format&fit=crop"
    },
    {
        _id: "8",
        name: "Kids Floral Sundress",
        price: 2800,
        category: "Kids",
        description: "A beautiful, lightweight floral dress for sunny adventures.",
        image: "https://images.unsplash.com/photo-1622290319146-7b63df48a635?q=80&w=800&auto=format&fit=crop"
    }
];

const path = require('path');

app.get('/api/products', (req, res) => {
    res.json(products);
});

// Serve the static frontend build in production
app.use(express.static(path.join(__dirname, '../client/build')));

// Catch-all route to serve React app for any other requests (helps with client-side routing)
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/build', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

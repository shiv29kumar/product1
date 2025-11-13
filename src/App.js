import logo from './logo.svg';
import './App.css';

import React, { useState } from "react";


const initialProducts = [
  {
    id: 1,
    name: "Laptop",
    category: "Electronics",
    price: 1200,
    image:"laptop.png",
  },
  {
    id: 2,
    name: "T-Shirt",
    category: "Clothing",
    price: 25,
    image:
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=500&q=60",
  },
  {
    id: 3,
    name: "The Great Gatsby",
    category: "Books",
    price: 15,
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=500&q=60",
  },
  {
    id: 4,
    name: "Smartphone",
    category: "Electronics",
    price: 800,
    image:
      "https://images.unsplash.com/photo-1510557880182-3d4d3cba35c1?auto=format&fit=crop&w=500&q=60",
  },
  {
    id: 5,
    name: "Jeans",
    category: "Clothing",
    price: 50,
    image:
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=500&q=60",
  },
  {
    id: 6,
    name: "Sapiens",
    category: "Books",
    price: 20,
    image:
      "https://images.unsplash.com/photo-1529655683826-aba9b3e77383?auto=format&fit=crop&w=500&q=60",
  },
];

export default function App() {
  const [products] = useState(initialProducts);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cart, setCart] = useState([]);

  const categories = ["All", ...new Set(products.map((p) => p.category))];

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className='heading'>
      <h1>Dynamic Product Filter & Car</h1>
    <div className="container">
      <div className="products">
        <h2>Products</h2>
        <div className="category-buttons">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={selectedCategory === cat ? "active" : ""}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="product-grid">
          {filteredProducts.map((p) => (
            <div key={p.id} className="product-card">
              <img src={"logo.png"} alt={p.name} />
              <h3>{p.name}</h3>
              <p className="category">{p.category}</p>
              <p className="price">${p.price}</p>
              <button onClick={() => addToCart(p)}>Add to Cart</button>
            </div>
          ))}
        </div>
      </div>

      <div className="cart">
        <h2>Shopping Cart</h2>
        {cart.length === 0 ? (
          <p>No items in cart</p>
        ) : (
          <ul>
            {cart.map((item) => (
              <li key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} />
                <div className="cart-info">
                  <p>
                    {item.name} x {item.qty}
                  </p>
                  <p>${item.price * item.qty}</p>
                </div>
                <button onClick={() => removeFromCart(item.id)}>✕</button>
              </li>
            ))}
          </ul>
        )}
        <div className="total">Total: ${total}</div>
      </div>
    </div>
    </div>
  );
}

'use client'

import { useState } from 'react'

export default function Home() {
  const [cartCount, setCartCount] = useState(0)

  const products = [
    {
      id: 1,
      name: 'Premium Headphones',
      category: 'Audio',
      price: 299,
      description: 'High-quality wireless headphones with noise cancellation',
      icon: '🎧',
      badge: 'Best Seller'
    },
    {
      id: 2,
      name: 'Smart Watch Pro',
      category: 'Wearables',
      price: 399,
      description: 'Advanced fitness tracking with health monitoring',
      icon: '⌚',
      badge: 'New'
    },
    {
      id: 3,
      name: 'Laptop Stand',
      category: 'Accessories',
      price: 79,
      description: 'Ergonomic aluminum stand for better posture',
      icon: '💻',
      badge: null
    },
    {
      id: 4,
      name: 'Wireless Mouse',
      category: 'Accessories',
      price: 49,
      description: 'Precision tracking with ergonomic design',
      icon: '🖱️',
      badge: null
    },
    {
      id: 5,
      name: 'Mechanical Keyboard',
      category: 'Accessories',
      price: 159,
      description: 'Premium mechanical switches for enhanced typing',
      icon: '⌨️',
      badge: 'Hot'
    },
    {
      id: 6,
      name: 'Portable Charger',
      category: 'Power',
      price: 59,
      description: '20,000mAh fast charging power bank',
      icon: '🔋',
      badge: null
    },
    {
      id: 7,
      name: 'Webcam 4K',
      category: 'Video',
      price: 129,
      description: 'Crystal clear 4K video for professional calls',
      icon: '📹',
      badge: null
    },
    {
      id: 8,
      name: 'USB-C Hub',
      category: 'Accessories',
      price: 89,
      description: 'Multi-port hub with power delivery',
      icon: '🔌',
      badge: null
    }
  ]

  const addToCart = () => {
    setCartCount(cartCount + 1)
  }

  return (
    <>
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="logo">ModernShop</div>
            <nav className="nav">
              <a href="#" className="nav-link">Products</a>
              <a href="#" className="nav-link">Categories</a>
              <a href="#" className="nav-link">Deals</a>
              <a href="#" className="nav-link">About</a>
            </nav>
            <div className="nav-icons">
              <button className="icon-btn">🔍</button>
              <button className="icon-btn">❤️</button>
              <button className="icon-btn">
                🛒
                {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Discover Premium Products</h1>
            <p>Shop the latest tech and accessories with fast, free shipping</p>
            <div className="hero-buttons">
              <button className="btn-primary">Shop Now</button>
              <button className="btn-secondary">View Collections</button>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="products-section">
        <div className="container">
          <div className="section-header">
            <h2>Featured Products</h2>
            <p>Handpicked items for tech enthusiasts</p>
          </div>
          <div className="products-grid">
            {products.map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-image">
                  {product.icon}
                  {product.badge && <span className="product-badge">{product.badge}</span>}
                </div>
                <div className="product-info">
                  <div className="product-category">{product.category}</div>
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-description">{product.description}</p>
                  <div className="product-footer">
                    <span className="product-price">${product.price}</span>
                    <button className="add-to-cart" onClick={addToCart}>
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2>Why Shop With Us</h2>
            <p>Premium service for premium products</p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🚚</div>
              <h3>Free Shipping</h3>
              <p>Free shipping on all orders over $50 with tracking included</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Secure Payment</h3>
              <p>Your payment information is safe with encrypted checkout</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">↩️</div>
              <h3>Easy Returns</h3>
              <p>30-day return policy with no questions asked</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💬</div>
              <h3>24/7 Support</h3>
              <p>Our team is always here to help with any questions</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h4>Shop</h4>
              <ul>
                <li><a href="#">All Products</a></li>
                <li><a href="#">New Arrivals</a></li>
                <li><a href="#">Best Sellers</a></li>
                <li><a href="#">Sale</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Company</h4>
              <ul>
                <li><a href="#">About Us</a></li>
                <li><a href="#">Contact</a></li>
                <li><a href="#">Careers</a></li>
                <li><a href="#">Blog</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Support</h4>
              <ul>
                <li><a href="#">Help Center</a></li>
                <li><a href="#">Shipping Info</a></li>
                <li><a href="#">Returns</a></li>
                <li><a href="#">Track Order</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Legal</h4>
              <ul>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms of Service</a></li>
                <li><a href="#">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 ModernShop. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  )
}

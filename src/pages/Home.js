import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import { categories, products } from '../data/products';
import './Home.css';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      <Navbar />

      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero-text">
          <div className="hero-tag">🎉 Summer Sale — Up to 60% off</div>
          <h1>Shop Everything<br />You <span>Love</span></h1>
          <p>Thousands of products across fashion, electronics, home & more — delivered fast.</p>
          <div className="hero-btns">
            <button className="btn-primary">Shop Now</button>
            <button className="btn-outline" onClick={() => navigate('/login')}>Login to get deals</button>
          </div>
          <div className="hero-stats">
            <div><strong>50K+</strong><span>Products</span></div>
            <div><strong>1.2M</strong><span>Buyers</span></div>
            <div><strong>4.8★</strong><span>Rating</span></div>
          </div>
        </div>

        <div className="hero-cards">
          <div className="hcard featured">
            <div className="hcard-img" style={{ background: 'rgba(249,115,22,0.15)' }}>👟</div>
            <div>
              <div className="hcard-name">Air Runner Pro</div>
              <div className="hcard-price">₹2,499</div>
              <div className="hcard-meta">⭐ 4.9 · 2.3k reviews</div>
            </div>
          </div>
          <div className="hcard">
            <div className="hcard-img" style={{ background: 'rgba(124,58,237,0.15)' }}>🎧</div>
            <div className="hcard-name">Beats Studio</div>
            <div className="hcard-price">₹4,999</div>
          </div>
          <div className="hcard">
            <div className="hcard-img" style={{ background: 'rgba(236,72,153,0.15)' }}>👜</div>
            <div className="hcard-name">Tote Bag</div>
            <div className="hcard-price">₹899</div>
          </div>
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="section">
        <div className="sec-header">
          <h2>Shop by category</h2>
          <span className="see-all">View all →</span>
        </div>
        <div className="cat-grid">
          {categories.map((c) => (
            <div className="cat-item" key={c.id}>
              <div className="cat-icon" style={{ background: c.bg }}>{c.emoji}</div>
              <div className="cat-name">{c.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Trending Products ── */}
      <section className="section">
        <div className="sec-header">
          <h2>Trending now 🔥</h2>
          <span className="see-all">See all →</span>
        </div>
        <div className="prod-grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* ── Banner ── */}
      <div className="banner">
        <div>
          <h2>🎁 Refer a friend, get ₹500 off!</h2>
          <p>Share your code and earn on every successful referral.</p>
        </div>
        <button className="banner-btn">Get my code →</button>
      </div>

      {/* ── Footer ── */}
      <footer className="footer">
        <div className="footer-top">
          <div>
            <div className="footer-logo">Zest<span>ify</span></div>
            <p>Your one-stop shop for everything you love.</p>
          </div>
          <div className="footer-col"><h4>Shop</h4><a>New Arrivals</a><a>Best Sellers</a><a>Sale</a></div>
          <div className="footer-col"><h4>Help</h4><a>Track Order</a><a>Returns</a><a>Contact</a></div>
          <div className="footer-col"><h4>Company</h4><a>About</a><a>Blog</a><a>Careers</a></div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Zestify. All rights reserved.</p>
          <p>Made with ❤️ in India</p>
        </div>
      </footer>
    </div>
  );
}

export default Home;

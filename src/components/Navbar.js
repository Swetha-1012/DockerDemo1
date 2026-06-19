import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const navigate = useNavigate();
  return (
    <nav className="navbar">
      <div className="nav-logo" onClick={() => navigate('/')}>Zest<span>ify</span></div>
      <div className="nav-links">
        <a onClick={() => navigate('/')}>Home</a>
        <a>Shop</a>
        <a>Deals</a>
        <a>About</a>
      </div>
      <div className="nav-right">
        <div className="nav-search">🔍 Search...</div>
        <button className="btn-login" onClick={() => navigate('/login')}>Login</button>
        <button className="btn-cart">🛒 Cart (0)</button>
      </div>
    </nav>
  );
}

export default Navbar;

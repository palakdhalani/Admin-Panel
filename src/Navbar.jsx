import React from "react";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">ShopLogo</div>
      <div className="navbar-search">
        <input
          type="text"
          className="navbar-search-input"
          placeholder="Search products..."
        />
        <button className="navbar-search-btn">
          <span role="img" aria-label="search">🔍</span>
        </button>
      </div>
      <ul className="navbar-links">
        <li><a href="/">Home</a></li>
        <li><a href="/products">Products</a></li>
        <li><a href="/deals">Deals</a></li>
        <li><a href="/about">About</a></li>
        <li><a href="/cart">Cart</a></li>
        <li><a href="/account">Account</a></li>
      </ul>
      <div className="navbar-profile">
        <a href="/account">
          <span role="img" aria-label="profile">👤</span>
        </a>
      </div>
      <div className="navbar-cart">
        <a href="/cart">
          <span role="img" aria-label="cart">🛒</span>
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
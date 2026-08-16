// src/components/Navbar.jsx
import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ShoppingBag, Heart, Menu, X, Search } from "lucide-react";
import { useCart, useWishlist } from "../../App";
import { FaSquarespace } from "react-icons/fa6";
import "./Navbar.css";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cart } = useCart();
  const { wishlist } = useWishlist();

  // Calculate total items count in cart
  const totalCartItems = cart
    ? cart.reduce((total, item) => total + item.quantity, 0)
    : 0;
  const totalWishlistItems = wishlist ? wishlist.length : 0;

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className="furnito-header">
      <nav className="furnito-nav">
        <Link
          to="/"
          className="flex items-baseline gap-2 font-serif text-2xl font-bold text-stone-900"
          onClick={closeMenu}
        >
          <FaSquarespace className="self-center text-amber-800 text-xl" />
          <span>
            Furnito<span className="text-amber-800">.</span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <ul className="nav-links-desktop">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) => (isActive ? "active-link" : "")}
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/shop"
              className={({ isActive }) => (isActive ? "active-link" : "")}
            >
              Shop
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              className={({ isActive }) => (isActive ? "active-link" : "")}
            >
              About Us
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) => (isActive ? "active-link" : "")}
            >
              Contact
            </NavLink>
          </li>
        </ul>

        {/* Action Icons (Search, Wishlist, Cart) */}
        <div className="nav-actions">
          <Link to="/shop" className="action-icon search-btn" title="Search">
            <Search size={20} />
          </Link>

          <Link to="/wishlist" className="action-icon" title="Wishlist">
            <Heart size={20} />
            {totalWishlistItems > 0 && (
              <span className="badge badge-wishlist">{totalWishlistItems}</span>
            )}
          </Link>

          <Link
            to="/cart"
            className="action-icon cart-btn"
            title="Shopping Cart"
          >
            <ShoppingBag size={20} />
            {totalCartItems > 0 && (
              <span className="badge badge-cart">{totalCartItems}</span>
            )}
          </Link>

          {/* Hamburger Menu Icon for Mobile */}
          <button
            className="mobile-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Navigation"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-menu ${isMobileMenuOpen ? "open" : ""}`}>
        <ul className="mobile-nav-links">
          <li>
            <NavLink to="/" onClick={closeMenu}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/shop" onClick={closeMenu}>
              Shop
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" onClick={closeMenu}>
              About Us
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" onClick={closeMenu}>
              Contact
            </NavLink>
          </li>
          <li>
            <NavLink to="/wishlist" onClick={closeMenu}>
              Wishlist ({totalWishlistItems})
            </NavLink>
          </li>
          <li>
            <NavLink to="/cart" onClick={closeMenu}>
              Cart ({totalCartItems})
            </NavLink>
          </li>
        </ul>
      </div>
    </header>
  );
}

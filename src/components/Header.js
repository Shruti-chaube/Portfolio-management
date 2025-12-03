import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/Header.css';

const Header = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const isActive = (path) => {
    return location.pathname === path ? 'nav-link active' : 'nav-link';
  };

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo">
          <svg className="logo-icon" width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="16" cy="16" r="14" stroke="#667eea" strokeWidth="2" fill="white"/>
            <path d="M10 18L14 14L18 18L22 12" stroke="#667eea" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="22" cy="12" r="1.5" fill="#667eea"/>
          </svg>
          <span className="logo-text">capitalmind</span>
          <span className="premium">PREMIUM</span>
        </Link>
        
        <button 
          className="mobile-menu-button" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`nav-links ${mobileMenuOpen ? 'mobile-open' : ''}`}>
          <Link to="/" className={isActive('/')} onClick={handleLinkClick}>Home</Link>
          <Link to="/portfolio" className={isActive('/portfolio')} onClick={handleLinkClick}>Portfolio</Link>
          <Link to="/experimentals" className={isActive('/experimentals')} onClick={handleLinkClick}>Experimentals</Link>
          <Link to="/stock-archives" className={isActive('/stock-archives')} onClick={handleLinkClick}>Stock Archives</Link>
          <Link to="/refer-a-friend" className={isActive('/refer-a-friend')} onClick={handleLinkClick}>Refer a friend</Link>
          <Link to="/subscription" className={isActive('/subscription')} onClick={handleLinkClick}>Gift a subscription</Link>
          <Link to="/account" className={isActive('/account')} onClick={handleLinkClick}>Account</Link>
        </div>
      </div>
    </nav>
  );
};

export default Header;



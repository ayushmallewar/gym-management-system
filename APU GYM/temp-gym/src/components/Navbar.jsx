import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Navbar.css';

function Navbar() {
  // State for mobile menu toggle
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Handle hamburger menu click
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Close menu when a link is clicked
  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo with Tagline */}
        <Link to="/" className="navbar-logo" onClick={handleLinkClick}>
          <div className="logo-icon">
            <svg width="50" height="50" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Hexagon Background */}
              <path d="M30 2 L52 15 L52 45 L30 58 L8 45 L8 15 Z" fill="url(#gradient1)" stroke="#dc143c" strokeWidth="2.5"/>
              <defs>
                <linearGradient id="gradient1" x1="0" y1="0" x2="60" y2="60" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#1a1a1a"/>
                  <stop offset="50%" stopColor="#2d2d2d"/>
                  <stop offset="100%" stopColor="#1a1a1a"/>
                </linearGradient>
                <linearGradient id="gradient2" x1="0" y1="0" x2="60" y2="60" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#ff1744"/>
                  <stop offset="100%" stopColor="#dc143c"/>
                </linearGradient>
              </defs>
              
              {/* Stylized Strong Arm/Bicep */}
              <ellipse cx="30" cy="32" rx="12" ry="10" fill="url(#gradient2)" transform="rotate(-15 30 32)"/>
              <ellipse cx="30" cy="32" rx="8" ry="6" fill="#ff4566" transform="rotate(-15 30 32)"/>
              
              {/* Barbell Weight */}
              <rect x="15" y="29" width="4" height="8" rx="1" fill="url(#gradient2)"/>
              <rect x="41" y="29" width="4" height="8" rx="1" fill="url(#gradient2)"/>
              <rect x="19" y="31.5" width="22" height="3" rx="1.5" fill="#ffffff"/>
              
              {/* Weight Plates - Left */}
              <rect x="13" y="27" width="2" height="12" rx="1" fill="#dc143c"/>
              <rect x="11" y="28" width="2" height="10" rx="1" fill="#ff1744"/>
              
              {/* Weight Plates - Right */}
              <rect x="45" y="27" width="2" height="12" rx="1" fill="#dc143c"/>
              <rect x="47" y="28" width="2" height="10" rx="1" fill="#ff1744"/>
              
              {/* Power Lines */}
              <line x1="30" y1="10" x2="26" y2="20" stroke="#dc143c" strokeWidth="2" strokeLinecap="round"/>
              <line x1="30" y1="10" x2="30" y2="20" stroke="#ff1744" strokeWidth="2" strokeLinecap="round"/>
              <line x1="30" y1="10" x2="34" y2="20" stroke="#dc143c" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <div className="logo-text">
            <div className="logo-title">APU FITNESS</div>
          </div>
        </Link>

        {/* Hamburger Menu Button */}
        <button 
          className={`hamburger-menu ${isMenuOpen ? 'active' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Navigation Menu */}
        <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <li className="nav-item">
            <Link to="/" className="nav-link" onClick={handleLinkClick}>Home</Link>
          </li>
          <li className="nav-item">
            <Link to="/about" className="nav-link" onClick={handleLinkClick}>About</Link>
          </li>
          <li className="nav-item">
            <Link to="/features" className="nav-link" onClick={handleLinkClick}>Features</Link>
          </li>
          <li className="nav-item">
            <Link to="/users" className="nav-link" onClick={handleLinkClick}>Users</Link>
          </li>
          <li className="nav-item">
            <Link to="/gallery" className="nav-link" onClick={handleLinkClick}>Gallery</Link>
          </li>
          <li className="nav-item">
            <Link to="/contact" className="nav-link" onClick={handleLinkClick}>Contact</Link>
          </li>
          <li className="nav-item">
            <Link to="/subscriptions" className="nav-link" onClick={handleLinkClick}>Subscriptions</Link>
          </li>
          <li className="nav-item">
            <Link to="/login" className="nav-link nav-link-login" onClick={handleLinkClick}>Login</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;

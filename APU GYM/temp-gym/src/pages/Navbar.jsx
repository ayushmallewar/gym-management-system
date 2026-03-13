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
          <div className="logo-icon">💪</div>
          <div className="logo-text">
            <div className="logo-title">APU FITNESS</div>
            <div className="logo-tagline">Never Give Up</div>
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

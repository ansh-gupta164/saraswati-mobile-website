import React, { useState, useEffect } from 'react';
import { Phone, Menu, X, Smartphone, ChevronRight } from 'lucide-react';
import { businessInfo } from '../data/businessInfo';
import './Navbar.css';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Products', href: '#categories' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        {/* Brand Logo */}
        <a href="#hero" className="nav-brand">
          <div className="brand-icon">
            <Smartphone className="icon" />
          </div>
          <div className="brand-text">
            <span className="brand-name">{businessInfo.name}</span>
            <span className="brand-hindi hindi-text">{businessInfo.hindiName}</span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="desktop-nav">
          <ul className="nav-links">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="nav-link">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop Call CTA */}
        <div className="desktop-cta">
          <a href={`tel:${businessInfo.formattedPhone}`} className="btn btn-primary nav-btn">
            <Phone className="btn-icon" size={18} />
            <span>Call Now</span>
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          className="mobile-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-drawer-header">
          <div className="brand-text">
            <span className="brand-name">{businessInfo.name}</span>
            <span className="brand-hindi hindi-text">{businessInfo.hindiName}</span>
          </div>
        </div>

        <nav className="mobile-nav">
          <ul>
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="mobile-link"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span>{link.name}</span>
                  <ChevronRight size={18} />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mobile-drawer-cta">
          <a
            href={`tel:${businessInfo.formattedPhone}`}
            className="btn btn-primary btn-lg w-full"
            onClick={() => setMobileMenuOpen(false)}
          >
            <Phone size={20} />
            <span>Call {businessInfo.phone}</span>
          </a>
          <a
            href={businessInfo.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary w-full"
            onClick={() => setMobileMenuOpen(false)}
          >
            Get Directions
          </a>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          className="mobile-overlay"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </header>
  );
};

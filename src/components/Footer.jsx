import React from 'react';
import { Smartphone, MapPin, Phone, Clock, Navigation } from 'lucide-react';
import { businessInfo } from '../data/businessInfo';
import './Footer.css';

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          {/* Brand Info Column */}
          <div className="footer-brand-col">
            <div className="footer-brand">
              <div className="footer-brand-icon">
                <Smartphone size={22} />
              </div>
              <div>
                <h3 className="footer-brand-name">{businessInfo.name}</h3>
                <span className="footer-brand-hindi hindi-text">{businessInfo.hindiName}</span>
              </div>
            </div>

            <p className="footer-desc">
              Your local mobile store on MG Road in Barwaha, Madhya Pradesh. Explore smartphones, chargers, earphones, and phone accessories.
            </p>
          </div>

          {/* Quick Nav Links */}
          <div className="footer-links-col">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-nav-list">
              <li><a href="#hero">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#categories">Product Categories</a></li>
              <li><a href="#why-us">Why Choose Us</a></li>
              <li><a href="#location">Store Location</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="footer-contact-col">
            <h4 className="footer-heading">Contact Info</h4>
            <ul className="footer-contact-list">
              <li>
                <MapPin size={18} className="footer-icon" />
                <span>{businessInfo.address}</span>
              </li>
              <li>
                <Phone size={18} className="footer-icon" />
                <a href={`tel:${businessInfo.formattedPhone}`} className="footer-phone-link">
                  {businessInfo.phone}
                </a>
              </li>
              <li>
                <Clock size={18} className="footer-icon" />
                <span>{businessInfo.hours}</span>
              </li>
              <li>
                <Navigation size={18} className="footer-icon" />
                <a
                  href={businessInfo.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-map-link"
                >
                  View on Google Maps
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom Line */}
        <div className="footer-bottom">
          <p>© {year} Saraswati Mobile. All rights reserved.</p>
          <div className="footer-bottom-badge">
            <span>Barwaha, Madhya Pradesh</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

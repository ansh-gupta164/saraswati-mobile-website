import React from 'react';
import { Phone, Navigation, ShieldCheck, MapPin, Sparkles, Smartphone, Zap } from 'lucide-react';
import { businessInfo } from '../data/businessInfo';
import './Hero.css';

export const Hero = () => {
  return (
    <section id="hero" className="hero-section">
      {/* Background Decorative Elements */}
      <div className="hero-bg-glow hero-bg-glow-1"></div>
      <div className="hero-bg-glow hero-bg-glow-2"></div>
      <div className="hero-grid-overlay"></div>

      <div className="container hero-container">
        <div className="hero-content">
          {/* Devanagari Badge */}
          <div className="hero-badge-wrapper">
            <span className="hero-badge">
              <Sparkles size={16} className="badge-sparkle" />
              <span className="hindi-text">{businessInfo.hindiName}</span>
              <span className="badge-dot">•</span>
              <span>Barwaha, MP</span>
            </span>
          </div>

          {/* Main Headings */}
          <h1 className="hero-title">
            Your Trusted Mobile Store in <span className="title-highlight">Barwaha</span>
          </h1>

          <p className="hero-subtitle">
            {businessInfo.description}
          </p>

          {/* Action CTAs */}
          <div className="hero-actions">
            <a href={`tel:${businessInfo.formattedPhone}`} className="btn btn-primary btn-lg hero-btn">
              <Phone size={20} />
              <span>Call Now ({businessInfo.phone})</span>
            </a>
            <a
              href={businessInfo.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-lg hero-btn"
            >
              <Navigation size={20} />
              <span>Get Directions</span>
            </a>
          </div>

          {/* Key Quick Highlights */}
          <div className="hero-highlights">
            <div className="highlight-item">
              <MapPin size={18} className="highlight-icon" />
              <span>MG Road, Barwaha</span>
            </div>
            <div className="highlight-divider"></div>
            <div className="highlight-item">
              <ShieldCheck size={18} className="highlight-icon" />
              <span>Local Store Support</span>
            </div>
            <div className="highlight-divider"></div>
            <div className="highlight-item">
              <Zap size={18} className="highlight-icon" />
              <span>{businessInfo.hours}</span>
            </div>
          </div>
        </div>

        {/* Hero Visual Mockup */}
        <div className="hero-visual">
          <div className="phone-mockup-wrapper">
            <div className="phone-frame">
              <div className="phone-notch"></div>
              <div className="phone-screen">
                <div className="screen-header">
                  <div className="screen-logo">
                    <Smartphone size={20} />
                    <span>{businessInfo.name}</span>
                  </div>
                  <span className="screen-badge hindi-text">{businessInfo.hindiName}</span>
                </div>
                
                <div className="screen-body">
                  <div className="screen-card screen-card-main">
                    <div className="card-badge-dot"></div>
                    <div>
                      <h4 className="card-title">Explore Smartphones</h4>
                      <p className="card-sub">Daily & Premium Models</p>
                    </div>
                  </div>

                  <div className="screen-grid">
                    <div className="screen-card mini">
                      <Zap size={18} className="mini-icon accent-blue" />
                      <span>Fast Chargers</span>
                    </div>
                    <div className="screen-card mini">
                      <ShieldCheck size={18} className="mini-icon accent-green" />
                      <span>Glass Guards</span>
                    </div>
                  </div>

                  <div className="screen-location-bar">
                    <MapPin size={16} />
                    <span>MG Rd, Barwaha, MP 451115</span>
                  </div>
                </div>

                <div className="screen-footer-cta">
                  <span>Call 090393 07143</span>
                </div>
              </div>
            </div>

            {/* Floating Decorative Cards */}
            <div className="floating-card float-1">
              <Sparkles size={16} className="float-icon" />
              <div>
                <strong>Barwaha Store</strong>
                <span>MG Road Location</span>
              </div>
            </div>

            <div className="floating-card float-2">
              <Zap size={16} className="float-icon blue" />
              <div>
                <strong>Open Today</strong>
                <span>Closes 9:00 PM</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { Phone, Navigation, Sparkles, MapPin, Store } from 'lucide-react';
import { businessInfo } from '../data/businessInfo';
import './ContactCTA.css';

export const ContactCTA = () => {
  return (
    <section id="contact" className="section contact-cta-section">
      <div className="container">
        <div className="cta-box">
          {/* Subtle Background Glow Decorative Elements */}
          <div className="cta-glow cta-glow-1"></div>
          <div className="cta-glow cta-glow-2"></div>

          <div className="cta-content">
            <span className="cta-badge">
              <Sparkles size={16} />
              <span>Contact Saraswati Mobile</span>
            </span>

            <h2 className="cta-title">
              Looking for a Mobile Store in Barwaha?
            </h2>

            <p className="cta-description">
              Visit Saraswati Mobile on MG Road or give us a call directly for store assistance and inquiries.
            </p>

            <div className="cta-buttons">
              <a href={`tel:${businessInfo.formattedPhone}`} className="btn btn-primary btn-lg cta-btn">
                <Phone size={22} />
                <span>Call {businessInfo.phone}</span>
              </a>

              <a
                href={businessInfo.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-white btn-lg cta-btn"
              >
                <Navigation size={22} />
                <span>Get Directions</span>
              </a>
            </div>

            <div className="cta-location-tag">
              <MapPin size={16} />
              <span>{businessInfo.address}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

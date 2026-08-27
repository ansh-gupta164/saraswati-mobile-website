import React, { useState } from 'react';
import { MapPin, Navigation, Copy, Check, Phone, Clock, Compass } from 'lucide-react';
import { businessInfo } from '../data/businessInfo';
import './LocationSection.css';

export const LocationSection = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyPlusCode = () => {
    navigator.clipboard.writeText(businessInfo.plusCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="location" className="section location-section">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">
            <Compass size={16} />
            <span>Store Location</span>
          </div>

          <h2 className="section-title">
            Visit <span className="title-highlight">{businessInfo.name}</span>
          </h2>

          <p className="section-description">
            Find us conveniently on MG Road in Barwaha, Madhya Pradesh.
          </p>
        </div>

        <div className="location-grid">
          {/* Left Info Panel */}
          <div className="location-card">
            <div className="location-card-header">
              <div className="location-badge">
                <MapPin size={18} />
                <span>Barwaha Shop</span>
              </div>
              <span className="hindi-tag hindi-text">{businessInfo.hindiName}</span>
            </div>

            <h3 className="location-heading">Store Address</h3>
            <p className="location-address">
              {businessInfo.address}
            </p>

            <div className="plus-code-box">
              <div className="plus-code-info">
                <span className="plus-code-label">Google Plus Code</span>
                <span className="plus-code-value">{businessInfo.plusCode}</span>
              </div>
              <button
                type="button"
                className="copy-btn"
                onClick={handleCopyPlusCode}
                title="Copy Plus Code"
              >
                {copied ? <Check size={16} className="text-success" /> : <Copy size={16} />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>

            <div className="location-meta-list">
              <div className="meta-item">
                <Clock size={18} className="meta-icon" />
                <div>
                  <strong>Hours</strong>
                  <span>{businessInfo.hours}</span>
                </div>
              </div>

              <div className="meta-item">
                <Phone size={18} className="meta-icon" />
                <div>
                  <strong>Phone</strong>
                  <a href={`tel:${businessInfo.formattedPhone}`} className="tel-link">
                    {businessInfo.phone}
                  </a>
                </div>
              </div>
            </div>

            <div className="location-actions">
              <a
                href={businessInfo.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-lg w-full"
              >
                <Navigation size={20} />
                <span>Get Directions on Google Maps</span>
              </a>
            </div>
          </div>

          {/* Right Embedded Map View */}
          <div className="map-frame-wrapper">
            <iframe
              title="Saraswati Mobile Google Map Location"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(businessInfo.embedMapQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="map-iframe"
            ></iframe>
            <div className="map-overlay-badge">
              <MapPin size={16} />
              <span>MG Road, Barwaha</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

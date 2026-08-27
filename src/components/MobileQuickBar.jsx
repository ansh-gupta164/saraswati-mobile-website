import React from 'react';
import { Phone, Navigation } from 'lucide-react';
import { businessInfo } from '../data/businessInfo';
import './MobileQuickBar.css';

export const MobileQuickBar = () => {
  return (
    <div className="mobile-quick-bar">
      <a href={`tel:${businessInfo.formattedPhone}`} className="btn btn-primary mobile-bar-btn">
        <Phone size={18} />
        <span>Call Store</span>
      </a>

      <a
        href={businessInfo.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-secondary mobile-bar-btn"
      >
        <Navigation size={18} />
        <span>Directions</span>
      </a>
    </div>
  );
};

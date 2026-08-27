import React from 'react';
import { MapPin, Navigation, Store, PhoneCall, ShieldCheck } from 'lucide-react';
import { businessInfo } from '../data/businessInfo';
import './WhyChooseUs.css';

export const WhyChooseUs = () => {
  const iconMap = {
    MapPin: MapPin,
    Navigation: Navigation,
    Store: Store,
    PhoneCall: PhoneCall
  };

  return (
    <section id="why-us" className="section why-us-section">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">
            <ShieldCheck size={16} />
            <span>Store Features</span>
          </div>

          <h2 className="section-title">
            Why Choose <span className="title-highlight">{businessInfo.name}</span>
          </h2>

          <p className="section-description">
            We offer Barwaha residents and visitors a transparent, accessible local shopping experience.
          </p>
        </div>

        <div className="why-us-grid">
          {businessInfo.whyChooseUs.map((pillar, index) => {
            const IconComponent = iconMap[pillar.icon] || Store;
            return (
              <div key={index} className="why-card">
                <div className="why-icon-box">
                  <IconComponent size={26} />
                </div>
                <h3 className="why-title">{pillar.title}</h3>
                <p className="why-desc">{pillar.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

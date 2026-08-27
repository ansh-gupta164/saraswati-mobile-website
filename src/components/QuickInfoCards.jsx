import React from 'react';
import { MapPin, Phone, Clock, Store, ExternalLink } from 'lucide-react';
import { businessInfo } from '../data/businessInfo';
import './QuickInfoCards.css';

export const QuickInfoCards = () => {
  const cards = [
    {
      title: "Location",
      value: businessInfo.address,
      subtitle: `Plus Code: ${businessInfo.plusCode}`,
      icon: MapPin,
      action: businessInfo.mapsUrl,
      actionText: "Get Directions",
      external: true
    },
    {
      title: "Phone",
      value: businessInfo.phone,
      subtitle: "Tap to call store directly",
      icon: Phone,
      action: `tel:${businessInfo.formattedPhone}`,
      actionText: "Call Now",
      external: false
    },
    {
      title: "Hours",
      value: businessInfo.hours,
      subtitle: "Standard Store Business Hours",
      icon: Clock,
      status: "open"
    },
    {
      title: "Store",
      value: businessInfo.name,
      subtitle: businessInfo.hindiName,
      icon: Store,
      isHindi: true
    }
  ];

  return (
    <section className="quick-info-section">
      <div className="container">
        <div className="quick-info-grid">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <div key={index} className="info-card">
                <div className="info-card-header">
                  <div className="info-icon-wrapper">
                    <Icon size={22} className="info-icon" />
                  </div>
                  {card.status === 'open' && (
                    <span className="status-pill">
                      <span className="pulse-dot"></span>
                      Open
                    </span>
                  )}
                </div>

                <div className="info-card-content">
                  <span className="info-label">{card.title}</span>
                  <h3 className={`info-value ${card.isHindi ? 'hindi-value' : ''}`}>
                    {card.value}
                  </h3>
                  <p className="info-subtitle">
                    {card.subtitle}
                  </p>
                </div>

                {card.action && (
                  <a
                    href={card.action}
                    target={card.external ? "_blank" : "_self"}
                    rel={card.external ? "noopener noreferrer" : ""}
                    className="info-card-link"
                  >
                    <span>{card.actionText}</span>
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

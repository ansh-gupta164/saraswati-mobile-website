import React from 'react';
import { Smartphone, ShieldCheck, Zap, Headphones, ShoppingBag, ArrowRight, Grid, Phone } from 'lucide-react';
import { businessInfo } from '../data/businessInfo';
import './Categories.css';

export const Categories = () => {
  const iconMap = {
    Smartphone: Smartphone,
    ShieldCheck: ShieldCheck,
    Zap: Zap,
    Headphones: Headphones,
    ShoppingBag: ShoppingBag,
  };

  return (
    <section id="categories" className="section categories-section">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">
            <Grid size={16} />
            <span>Store Offerings</span>
          </div>

          <h2 className="section-title">
            Explore Our <span className="title-highlight">Categories</span>
          </h2>

          <p className="section-description">
            Discover a wide range of mobile devices and everyday phone accessories available at Saraswati Mobile on MG Road, Barwaha.
          </p>
        </div>

        <div className="categories-grid">
          {businessInfo.categories.map((category) => {
            const IconComponent = iconMap[category.icon] || Smartphone;
            return (
              <div key={category.id} className="category-card">
                <div className="card-top">
                  <div className="category-icon-box">
                    <IconComponent size={24} />
                  </div>
                  <span className="category-badge">{category.badge}</span>
                </div>

                <div className="card-content">
                  <h3 className="category-title">{category.title}</h3>
                  <p className="category-desc">{category.description}</p>
                </div>

                <div className="card-footer">
                  <a
                    href={`tel:${businessInfo.formattedPhone}`}
                    className="category-link"
                    title={`Inquire about ${category.title} at ${businessInfo.phone}`}
                  >
                    <span>Inquire Availability</span>
                    <ArrowRight size={16} className="link-arrow" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        <div className="categories-banner">
          <div className="banner-text">
            <h4>Looking for specific phone accessories or devices in Barwaha?</h4>
            <p>Call Saraswati Mobile directly at {businessInfo.phone} for store assistance.</p>
          </div>
          <a href={`tel:${businessInfo.formattedPhone}`} className="btn btn-primary">
            <Phone size={18} />
            <span>Call Store Now</span>
          </a>
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { Store, MapPin, Smartphone, CheckCircle2, Shield, HeartHandshake } from 'lucide-react';
import { businessInfo } from '../data/businessInfo';
import './AboutSection.css';

export const AboutSection = () => {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <div className="about-grid">
          {/* Left Text Column */}
          <div className="about-content">
            <div className="section-badge">
              <Store size={16} />
              <span>Local Business</span>
            </div>

            <h2 className="section-title">
              About <span className="title-highlight">{businessInfo.name}</span>
            </h2>

            <p className="about-lead">
              {businessInfo.aboutText}
            </p>

            <div className="about-points">
              <div className="point-card">
                <div className="point-icon">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="point-title">MG Road Location</h4>
                  <p className="point-desc">
                    Centrally positioned on MG Road in Barwaha for local shoppers and visitors.
                  </p>
                </div>
              </div>

              <div className="point-card">
                <div className="point-icon">
                  <Smartphone size={20} />
                </div>
                <div>
                  <h4 className="point-title">Mobile Products & Essentials</h4>
                  <p className="point-desc">
                    Explore smartphones, charging cables, earphones, cases, and protective guards.
                  </p>
                </div>
              </div>

              <div className="point-card">
                <div className="point-icon">
                  <HeartHandshake size={20} />
                </div>
                <div>
                  <h4 className="point-title">Direct In-Store Assistance</h4>
                  <p className="point-desc">
                    Get friendly support from local staff to help you select products for your needs.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Visual Card Column */}
          <div className="about-visual">
            <div className="about-card-stack">
              <div className="about-main-card">
                <div className="card-top-bar">
                  <div className="store-tag">
                    <Store size={18} />
                    <span>Barwaha Store</span>
                  </div>
                  <span className="hindi-badge hindi-text">{businessInfo.hindiName}</span>
                </div>

                <div className="about-card-body">
                  <h3 className="about-card-title">{businessInfo.name}</h3>
                  <p className="about-card-sub">{businessInfo.category}</p>

                  <div className="about-card-info-list">
                    <div className="info-list-item">
                      <CheckCircle2 size={16} className="text-accent" />
                      <span>Located on MG Rd, Barwaha, MP</span>
                    </div>
                    <div className="info-list-item">
                      <CheckCircle2 size={16} className="text-accent" />
                      <span>Phone: {businessInfo.phone}</span>
                    </div>
                    <div className="info-list-item">
                      <CheckCircle2 size={16} className="text-accent" />
                      <span>Daily Hours: {businessInfo.hours}</span>
                    </div>
                  </div>
                </div>

                <div className="about-card-footer">
                  <a
                    href={`tel:${businessInfo.formattedPhone}`}
                    className="btn btn-primary w-full"
                  >
                    Call Store Directly
                  </a>
                </div>
              </div>

              <div className="about-badge-floating">
                <Shield size={20} className="text-accent" />
                <div>
                  <strong>Trusted Store</strong>
                  <span>Barwaha, Madhya Pradesh</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

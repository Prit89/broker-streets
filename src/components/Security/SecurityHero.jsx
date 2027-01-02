import React from "react";
import "./SecurityHero.css";

function SecurityHero() {
  return (
    <section className="security-hero">
      <div className="security-hero-bg" aria-hidden="true" />
      <div className="security-hero-grid" aria-hidden="true" />

      <div className="security-hero-content">
        <div className="security-eyebrow">
          <span className="security-eyebrow-dot" />
          SECURITY & DATA PROTECTION
        </div>

        <h1>
          Your Business.
          <span>Your Data.</span>
          <span className="security-heading-blue">Our Priority.</span>
        </h1>

        <p>
          Protecting your business information with role-based access,
          data encryption and secure database management.
        </p>

        <div className="security-hero-actions">
          <a href="/demo" className="security-primary-btn">
            Explore Broker Streets <span>↗</span>
          </a>
          <a href="#security-features" className="security-text-link">
            Discover our security <span>↓</span>
          </a>
        </div>

        <div className="security-trust-note">
          <span>✓</span>
          Built with business information protection in mind.
        </div>
      </div>

      <div className="security-visual" aria-hidden="true">
        <div className="security-orbit security-orbit-one" />
        <div className="security-orbit security-orbit-two" />
        <div className="security-glow" />
        <div className="security-main-shield">
          <div className="security-shield-inner">🛡️</div>
        </div>

        <div className="security-float-card security-float-one">
          <span className="security-float-icon">🔐</span>
          <div><strong>Access Control</strong><small>Role-based permissions</small></div>
          <span className="security-check">✓</span>
        </div>

        <div className="security-float-card security-float-two">
          <span className="security-float-icon">🔒</span>
          <div><strong>Data Encryption</strong><small>Information protection</small></div>
          <span className="security-check">✓</span>
        </div>

        <div className="security-floating-dot dot-one" />
        <div className="security-floating-dot dot-two" />
      </div>
    </section>
  );
}

export default SecurityHero;

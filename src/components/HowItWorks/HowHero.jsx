
import React from "react";
import { Link } from "react-router-dom";
import "./HowHero.css";

const HowHero = () => {
  return (
    <section className="bs-how-hero">
      <div className="how-hero-orb how-hero-orb-one"></div>
      <div className="how-hero-orb how-hero-orb-two"></div>
      <div className="how-hero-grid-pattern"></div>

      <div className="bs-how-container bs-how-hero-grid">
        <div className="bs-how-hero-content how-reveal">
          <span className="bs-how-eyebrow">
            HOW BROKER STREETS WORKS
          </span>

          <h1>
            From everyday transactions to
            <span> organised business management.</span>
          </h1>

          <p>
            Broker Streets brings your diamond business activities
            together in one structured workspace. Manage deals,
            dealers, payments and financial records with greater clarity.
          </p>

          <div className="bs-how-hero-actions">
            <Link to="/demo" className="bs-how-primary-btn">
              Book a Demo <span>↗</span>
            </Link>

            <a href="#workflow" className="bs-how-secondary-link">
              Explore the process ↓
            </a>
          </div>

          <div className="bs-how-hero-note">
            <span>✓</span>
            Designed for diamond traders, brokers and retailers.
          </div>
        </div>

        <div className="bs-how-preview how-reveal">
          <div className="bs-how-preview-top">
            <div>
              <span className="bs-preview-label">WORKSPACE OVERVIEW</span>
              <h3>Business at a glance</h3>
            </div>
            <span className="bs-preview-menu">•••</span>
          </div>

          <div className="bs-preview-welcome">
            <div>
              <span>YOUR BUSINESS WORKSPACE</span>
              <strong>Everything in one place.</strong>
            </div>
            <div className="bs-preview-logo">◇</div>
          </div>

          <div className="bs-preview-modules">
            <div className="bs-preview-module">
              <span className="bs-preview-module-icon">◇</span>
              <div>
                <strong>Deals</strong>
                <small>Transaction records</small>
              </div>
              <span className="bs-preview-arrow">↗</span>
            </div>

            <div className="bs-preview-module">
              <span className="bs-preview-module-icon">♙</span>
              <div>
                <strong>Dealers</strong>
                <small>Business contacts</small>
              </div>
              <span className="bs-preview-arrow">↗</span>
            </div>

            <div className="bs-preview-module">
              <span className="bs-preview-module-icon">₹</span>
              <div>
                <strong>Payments</strong>
                <small>Payment tracking</small>
              </div>
              <span className="bs-preview-arrow">↗</span>
            </div>

            <div className="bs-preview-module">
              <span className="bs-preview-module-icon">▥</span>
              <div>
                <strong>Analytics</strong>
                <small>Business insights</small>
              </div>
              <span className="bs-preview-arrow">↗</span>
            </div>
          </div>

          <div className="bs-preview-footer">
            <span className="bs-preview-footer-dot"></span>
            A more organised way to work
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowHero;

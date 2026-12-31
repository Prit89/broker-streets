
import React from "react";
import "./DemoHero.css";
function DemoHero() {
  return (
    <section className="demo-hero">

      {/* Hero Content */}
      <div className="demo-hero-content">

        <span className="demo-hero-label">
          BROKER STREETS · BUSINESS MANAGEMENT
        </span>

        <h1>
          Bring Clarity to Your
          <span> Diamond Business.</span>
        </h1>

        <p>
          Discover a smarter way to manage your diamond
          business. Explore how Broker Streets helps
          brokers, traders and retailers organize their
          daily business operations.
        </p>

        {/* Action Buttons */}
        <div className="demo-hero-actions">

          <a href="#demo-form" className="demo-primary-btn">
            Book Your Free Demo
          </a>

          <a href="#demo-features" className="demo-secondary-btn">
            Explore Features
          </a>

        </div>

        {/* Trust Information */}
        <div className="demo-hero-trust">
          <span>Designed for Diamond Businesses</span>
          <span>Simple Business Management</span>
          <span>Guided Product Demo</span>
        </div>

      </div>

    </section>
  );
}

export default DemoHero;

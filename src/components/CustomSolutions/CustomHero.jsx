
import React from "react";
import "./CustomHero.css";

function CustomHero() {
  return (
    <section className="custom-hero">

      <div className="custom-hero-content">

        <h1>
          Your business is unique.
          <span>Your solution should be too.</span>
        </h1>

        <p>
          Every business has its own way of working. Discover a
          more personalized approach with solutions designed
          around your requirements.
        </p>

        <div className="custom-hero-actions">

          <a href="/demo" className="custom-primary-btn shine-btn">
            Let's discuss your needs <span>↗</span>
          </a>

          <a href="/contact" className="custom-text-link">
            Talk to our team <span>→</span>
          </a>

        </div>

        <div className="custom-trust-note">
          <span className="trust-dot"></span>
          A business-first approach to better solutions
        </div>

      </div>

      <div className="custom-visual">

        <div className="visual-orbit orbit-one"></div>
        <div className="visual-orbit orbit-two"></div>
        <div className="visual-orbit orbit-three"></div>

        <div className="visual-glow"></div>

        <div className="visual-card">

          <div className="visual-card-top">
            <span className="visual-card-label">
              BROKER STREETS
            </span>

            <span className="visual-status">
              <i></i> YOUR BUSINESS
            </span>
          </div>

          <div className="visual-diamond-wrap">
            <div className="visual-diamond">◇</div>
            <div className="diamond-ring"></div>
          </div>

          <h3>Made for your workflow.</h3>

          <p>
            Thoughtful solutions. Business-focused approach.
          </p>

          <div className="visual-card-footer">
            <span>PERSONALIZED</span>
            <span>FLEXIBLE</span>
            <span>CONNECTED</span>
          </div>

        </div>

        <div className="floating-label floating-one">
          <span>✦</span> Flexible solutions
        </div>

        <div className="floating-label floating-two">
          <span>✓</span> Your business, your way
        </div>

        <div className="visual-small-dot dot-one"></div>
        <div className="visual-small-dot dot-two"></div>

      </div>

    </section>
  );
}

export default CustomHero;

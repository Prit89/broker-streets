
import React from "react";
import { Link } from "react-router-dom";
import "./CustomCTA.css";

const CustomCTA = () => {
  return (
    <section className="custom-cta">
      <div className="custom-cta-container">
        <div className="custom-cta-content">
          <span className="custom-cta-eyebrow">
            LET'S BUILD SOMETHING BETTER
          </span>

          <h2>
            Let's find the right solution for your business.
          </h2>

          <p>
            Every business has different needs. Let's understand yours and
            explore how Broker Streets can support your next step.
          </p>

          <div className="custom-cta-actions">
            <Link to="/demo" className="custom-cta-button">
              <span>Book a Demo</span>
              <span className="custom-cta-arrow">↗</span>
            </Link>

            <Link to="/contact" className="custom-cta-secondary">
              Talk to Our Team
              <span>→</span>
            </Link>
          </div>

          <div className="custom-cta-note">
            <span className="custom-cta-note-dot"></span>
            A conversation is the first step towards the right solution.
          </div>
        </div>

        <div className="custom-cta-visual">
          <div className="custom-cta-orbit custom-cta-orbit-one"></div>
          <div className="custom-cta-orbit custom-cta-orbit-two"></div>
          <div className="custom-cta-orbit custom-cta-orbit-three"></div>

          <div className="custom-cta-center">
            <span className="custom-cta-center-symbol">◇</span>
            <span className="custom-cta-center-text">BROKER STREETS</span>
          </div>

          <div className="custom-cta-floating custom-cta-floating-top">
            <span>01</span>
            Your Business
          </div>

          <div className="custom-cta-floating custom-cta-floating-bottom">
            <span>02</span>
            Your Solution
          </div>
        </div>
      </div>

      <div className="custom-cta-background-glow"></div>
    </section>
  );
};

export default CustomCTA;

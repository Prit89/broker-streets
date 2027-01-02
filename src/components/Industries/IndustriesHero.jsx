
import React from "react";
import { Link } from "react-router-dom";
import "./IndustriesHero.css";

function IndustriesHero() {
  return (
    <section className="industries-hero">

      <div className="industries-hero-shape shape-one"></div>
      <div className="industries-hero-shape shape-two"></div>
      <div className="industries-hero-glow"></div>

      <div className="industries-hero-content">
        <div className="industries-eyebrow">
          INDUSTRIES WE SERVE
        </div>

        <h1>
          Built for the
          <br />
          <span>Diamond Industry.</span>
        </h1>

        <p>
          Every diamond business has its own way of working.
          Broker Streets brings financial management, deal
          tracking and business records together in one
          organised digital workspace.
        </p>

        <div className="industries-hero-actions">
          <Link to="/contact" className="industries-primary-btn">
            Get in Touch <span>↗</span>
          </Link>

          <Link to="/features" className="industries-secondary-btn">
            Explore Features <span>→</span>
          </Link>
        </div>
      </div>

      <div className="industries-hero-bottom">
        <span>SMARTER BUSINESS MANAGEMENT</span>
        <span>BUILT FOR THE DIAMOND INDUSTRY</span>
      </div>

    </section>
  );
}

export default IndustriesHero;

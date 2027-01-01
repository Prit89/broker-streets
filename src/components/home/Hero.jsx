
import React from "react";
import { Link } from "react-router-dom";
import "./Hero.css";
import DashboardPreview from "./DashboardPreview";
import FloatingDiamonds from "./FloatingDiamonds";

function Hero() {
  return (
    <section className="bs-hero">
      <FloatingDiamonds />

      <div className="bs-hero-content">
        <span className="bs-eyebrow">
          <span className="bs-eyebrow-dot" />
          FINANCIAL MANAGEMENT FOR DIAMOND BUSINESSES
        </span>

        <h1>
          Your Diamond
          <br />
          Business. <span>Better</span>
          <br />
          <span>Connected.</span>
        </h1>

        <p>
          Manage deals, dealers, payments and business
          finances through one centralized platform.
          Bring greater organization and clarity to
          your diamond business.
        </p>

        <div className="bs-hero-actions">
          <Link to="/demo" className="bs-btn-primary">
            Book a Demo <span>↗</span>
          </Link>

          <Link to="/features" className="bs-btn-secondary">
            Explore Platform <span>→</span>
          </Link>
        </div>

        <div className="bs-hero-trust">
          <span>◆ Built for diamond businesses</span>
          <span>◆ Designed for better management</span>
        </div>
      </div>

      <DashboardPreview />
    </section>
  );
}

export default Hero;

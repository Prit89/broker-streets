import React from "react";
import { Link } from "react-router-dom";
import "./FeaturesCTA.css";

function FeaturesCTA() {
  return (
    <section className="features-cta-redesign">

      <div className="features-cta-redesign-shape"></div>

      <div className="features-cta-redesign-content feature-reveal">

        <span className="redesign-eyebrow">
          GET STARTED
        </span>

        <h2>
          Bring your business
          <br />
          <span>into one clear picture.</span>
        </h2>

        <p>
          Explore a more organized approach to managing your
          diamond business, transactions and financial activities.
          Bring everything together with Broker Streets.
        </p>

        <div className="features-cta-redesign-actions">

          <Link to="/demo">
            Book a Demo
            <span>↗</span>
          </Link>

          <span>
            BUILT FOR DIAMOND BUSINESSES
          </span>

        </div>

      </div>

      <div className="features-cta-redesign-bottom">

        <span>BROKER STREETS</span>

        <span>
          BUSINESS MANAGEMENT / DIAMOND INDUSTRY
        </span>

      </div>

    </section>
  );
}

export default FeaturesCTA;
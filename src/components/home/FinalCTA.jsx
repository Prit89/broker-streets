
import React from "react";
import { Link } from "react-router-dom";
import "./FinalCTA.css";

function FinalCTA() {
  return (
    <section className="bs-final-cta bs-reveal">

      <div className="bs-cta-decoration" />

      <span className="bs-eyebrow">TAKE THE NEXT STEP</span>

      <h2>
        Bring your diamond
        <br />
        business together.
      </h2>

      <p>
        Discover a more organized way to manage
        your business with Broker Streets.
      </p>

      <Link to="/demo" className="bs-cta-button">
        Book Your Personalised Demo ↗
      </Link>

      <span className="bs-cta-bottom">
        BROKER STREETS · FINANCIAL MANAGEMENT FOR DIAMOND BUSINESSES
      </span>

    </section>
  );
}

export default FinalCTA;

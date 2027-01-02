
import React from "react";
import { Link } from "react-router-dom";
import "./IndustriesCTA.css";

function IndustriesCTA() {
  return (
    <section className="industries-cta">

      <div className="industries-cta-decoration"></div>
      <div className="industries-cta-decoration-two"></div>

      <div className="industries-cta-content industry-reveal">
        <span className="industries-label">
          YOUR BUSINESS. BETTER ORGANISED.
        </span>

        <h2>
          Ready to bring clarity
          <br />
          to your diamond business?
        </h2>

        <p>
          Discover a more organised way to manage deals,
          dealers, payments and financial activities.
        </p>

        <Link to="/contact" className="industries-cta-btn">
          Let's Connect <span>↗</span>
        </Link>
      </div>

    </section>
  );
}

export default IndustriesCTA;

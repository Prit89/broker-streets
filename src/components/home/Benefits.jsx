
import React from "react";
import { Link } from "react-router-dom";
import "./Benefits.css";

const benefits = [
  "One centralized business workspace",
  "Organized deal and payment records",
  "Better visibility into transactions",
  "Simplified dealer management",
  "Convenient financial monitoring",
  "More structured business operations",
];

function Benefits() {
  return (
    <section className="bs-benefits bs-reveal">

      <div className="bs-benefits-content">
        <span className="bs-eyebrow">WHY BROKER STREETS</span>

        <h2>
          Less complexity.
          <br />
          More <span>clarity.</span>
        </h2>

        <p>
          A more organized way to manage your diamond
          business, helping you keep essential
          information accessible and business
          activities structured.
        </p>

        <Link to="/demo" className="bs-btn-primary">
          Experience Broker Streets ↗
        </Link>
      </div>

      <div className="bs-benefits-list">
        {benefits.map((benefit, index) => (
          <div
            className="bs-benefit-item"
            key={benefit}
            style={{ "--reveal-delay": `${index * 70}ms` }}
          >
            <span>✓</span>
            <p>{benefit}</p>
            <small>0{index + 1}</small>
          </div>
        ))}
      </div>

    </section>
  );
}

export default Benefits;

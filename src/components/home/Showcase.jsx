
import React from "react";
import { Link } from "react-router-dom";
import "./Showcase.css";

const features = [
  ["◇", "Deals Management", "Organized business transactions"],
  ["◎", "Dealer Management", "Connected business relationships"],
  ["⇄", "Payments", "Structured payment records"],
  ["▤", "Daily Finance", "Everyday financial activities"],
  ["⌁", "Analytics", "Business insights and reporting"],
];

function Showcase() {
  return (
    <section className="bs-showcase bs-reveal">

      <div className="bs-showcase-content">
        <span className="bs-eyebrow">
          YOUR BUSINESS AT A GLANCE
        </span>

        <h2>
          Know what's happening
          <br />
          across your <span>business.</span>
        </h2>

        <p>
          Bring important business information into a
          structured workspace. Access deal records,
          dealer information, payments and financial
          activities without switching between multiple
          record-keeping methods.
        </p>

        <div className="bs-showcase-points">
          <div><span>✓</span> Centralized information</div>
          <div><span>✓</span> Organized business records</div>
          <div><span>✓</span> Convenient financial overview</div>
        </div>

        <Link to="/how-it-works" className="bs-btn-primary">
          See How It Works ↗
        </Link>
      </div>

      <div className="bs-showcase-visual">
        <div className="bs-showcase-card">

          <div className="bs-showcase-header">
            <div>
              <span>BUSINESS WORKSPACE</span>
              <h3>Manage with clarity.</h3>
            </div>
            <span className="bs-showcase-mark">BS.</span>
          </div>

          {features.map(([icon, title, description]) => (
            <div className="bs-showcase-feature" key={title}>
              <span className="bs-showcase-feature-icon">{icon}</span>

              <div>
                <strong>{title}</strong>
                <small>{description}</small>
              </div>

              <span className="bs-showcase-arrow">→</span>
            </div>
          ))}

        </div>
      </div>

    </section>
  );
}

export default Showcase;

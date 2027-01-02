import React from "react";
import "./SecurityCTA.css";

function SecurityCTA() {
  return (
    <section className="security-cta">
      <div className="security-cta-content">
        <span>LET'S BUILD CONFIDENCE</span>
        <h2>Have questions about your business security?</h2>
        <p>
          Connect with the Broker Streets team to learn more about our
          security features.
        </p>
        <a href="/contact" className="security-cta-btn">
          Contact Our Team <span>↗</span>
        </a>
      </div>
      <div className="security-cta-decoration" aria-hidden="true">🛡️</div>
      <div className="security-cta-ring" aria-hidden="true" />
    </section>
  );
}

export default SecurityCTA;

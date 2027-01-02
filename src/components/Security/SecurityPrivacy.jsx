import React from "react";
import "./SecurityPrivacy.css";

function SecurityPrivacy() {
  return (
    <section className="security-privacy-section">
      <div className="security-privacy-visual" aria-hidden="true">
        <div className="privacy-circle privacy-circle-one" />
        <div className="privacy-circle privacy-circle-two" />
        <div className="privacy-center-icon">🔐</div>
        <div className="privacy-mini-card"><span>✓</span>Privacy-focused approach</div>
      </div>

      <div className="security-privacy-content">
        <span className="security-section-label">PRIVACY & TRUST</span>
        <h2>Your business information <span>deserves attention.</span></h2>
        <p>
          We understand the importance of business information. Our platform
          incorporates role-based permissions, data encryption and secure
          database management as part of its security approach.
        </p>
        <div className="security-privacy-points">
          <div><span>✓</span>Role-based permissions</div>
          <div><span>✓</span>Data encryption</div>
          <div><span>✓</span>Secure database</div>
        </div>
      </div>
    </section>
  );
}

export default SecurityPrivacy;

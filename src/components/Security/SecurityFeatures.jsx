import React from "react";
import "./SecurityFeatures.css";

const securityFeatures = [
  {
    icon: "🔐",
    number: "01",
    title: "Role-Based Access",
    description: "Manage who can access different areas of your business platform with permissions based on individual user roles.",
    tag: "ACCESS CONTROL",
  },
  {
    icon: "🛡️",
    number: "02",
    title: "Data Encryption",
    description: "Data encryption helps protect business information by making it unreadable without the appropriate decryption method.",
    tag: "DATA PROTECTION",
  },
  {
    icon: "🗄️",
    number: "03",
    title: "Secure Database",
    description: "A secure database environment supports the organized management and protection of important business information.",
    tag: "DATABASE SECURITY",
  },
];

function SecurityFeatures() {
  return (
    <section className="security-features-section" id="security-features">
      <div className="security-features-orb" aria-hidden="true" />
      <div className="security-section-heading">
        <span className="security-section-label">OUR SECURITY FOUNDATION</span>
        <h2>Three layers of <span>business protection.</span></h2>
      </div>

      <div className="security-feature-grid">
        {securityFeatures.map((feature, index) => (
          <article className="security-feature-card" key={feature.number} style={{ "--card-index": index }}>
            <div className="security-card-top">
              <span className="security-card-number">{feature.number}</span>
              <span className="security-card-arrow">↗</span>
            </div>
            <div className="security-feature-icon">{feature.icon}</div>
            <span className="security-feature-tag">{feature.tag}</span>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
            <div className="security-card-line" />
          </article>
        ))}
      </div>
    </section>
  );
}

export default SecurityFeatures;

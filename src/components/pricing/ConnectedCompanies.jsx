
import React from "react";
import "./ConnectedCompanies.css";

const companies = [
  "Canva",
  "databricks",
  "CONFLUENT",
  "AUTODESK",
  "lightspeed",
  "Rakuten",
  "freshworks",
  "AVEVA",
  "employment hero",
  "QUALIFIED",
  "Send",
  "zembl",
];

function ConnectedCompanies() {
  return (
    <section className="connected-companies-section">

      <div className="connected-companies-heading">
        <span>OUR BUSINESS ECOSYSTEM</span>

        <h2>
          Connected with the
          <br />
          <span>business world.</span>
        </h2>

        <p>
          Discover an ecosystem of businesses and platforms
          that help modern companies work smarter.
        </p>
      </div>

      <div className="companies-topline">
        <h3>Companies across the business ecosystem</h3>
        <span>OUR NETWORK ↗</span>
      </div>

      <div className="companies-grid">
        {companies.map((company, index) => (
          <div
            className="company-logo"
            key={company}
            style={{ "--logo-delay": `${index * 50}ms` }}
          >
            <span>{company}</span>
          </div>
        ))}
      </div>

      <div className="companies-bottom-text">
        <span>ONE WORKSPACE.</span>
        <span>BETTER BUSINESS MANAGEMENT.</span>
      </div>

    </section>
  );
}

export default ConnectedCompanies;

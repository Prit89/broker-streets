
import React from "react";
import "./ConnectedCompanies.css";

const companies = [
  { name: "De Beers Group", domain: "debeersgroup.com" },
  { name: "ALROSA", domain: "alrosa.ru" },
  { name: "Rio Tinto", domain: "riotinto.com" },
  { name: "Hari Krishna Exports", domain: "hk.co" },
  { name: "SRK Exports", domain: "srk.one" },
  { name: "KGK Group", domain: "kgkgroup.com" },
  { name: "Rosy Blue", domain: "rosyblue.com" },
  { name: "Venus Jewel", domain: "venusjewel.com" },
  { name: "Kiran Gems", domain: "kirangems.com" },
  { name: "Dharmanandan Diamonds", domain: "ddpl.com" },
  { name: "Asian Star", domain: "asianstargroup.com" },
  { name: "Laxmi Diamond", domain: "laxmidiamond.com" },
];

function ConnectedCompanies() {
  return (
    <section className="connected-companies-section">

      <div className="connected-companies-heading">
        <span>OUR BUSINESS ECOSYSTEM</span>

        <h2>
          Connected with the
          <br />
          <span>diamond industry.</span>
        </h2>

        <p>
          Bringing diamond manufacturers, traders, brokers
          and jewellery businesses together through one
          connected business management platform.
        </p>
      </div>

      <div className="companies-topline">
        <h3>Trusted names in the diamond industry</h3>
        <span>DIAMOND NETWORK ↗</span>
      </div>

      <div className="companies-grid">
        {companies.map((company, index) => (
          <div
            className="company-logo"
            key={company.name}
            style={{ "--logo-delay": `${index * 50}ms` }}
          >
            <img
              src={`https://www.google.com/s2/favicons?domain=${company.domain}&sz=128`}
              alt={`${company.name} logo`}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.style.display = "none";
                e.currentTarget.nextElementSibling.style.display = "block";
              }}
            />

            <span>{company.name}</span>
          </div>
        ))}
      </div>

      <div className="companies-bottom-text">
        <span>ONE WORKSPACE.</span>
        <span>ONE DIAMOND INDUSTRY.</span>
      </div>

    </section>
  );
}

export default ConnectedCompanies;

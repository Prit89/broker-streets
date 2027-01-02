
import React from "react";
import "./IndustriesList.css";

const industries = [
  {
    number: "01",
    icon: "◇",
    title: "Diamond Traders",
    description:
      "Manage diamond buying and selling activities with a structured system for tracking deals, payments, brokerage and business transactions.",
    features: [
      "Buying and selling records",
      "Deal and payment tracking",
      "Transaction management",
    ],
    tag: "TRADE MANAGEMENT",
  },
  {
    number: "02",
    icon: "◈",
    title: "Diamond Brokers",
    description:
      "Keep brokerage operations organised by managing dealer relationships, recording commissions and monitoring every business deal.",
    features: [
      "Brokerage calculations",
      "Dealer management",
      "Commission tracking",
    ],
    tag: "BROKERAGE MANAGEMENT",
  },
  {
    number: "03",
    icon: "◇",
    title: "Diamond Retailers",
    description:
      "Maintain clear financial records and organise business transactions to support better day-to-day retail operations.",
    features: [
      "Financial record keeping",
      "Payment monitoring",
      "Business transaction history",
    ],
    tag: "RETAIL OPERATIONS",
  },
  {
    number: "04",
    icon: "✧",
    title: "Diamond Wholesalers",
    description:
      "Organise large-scale business dealings, maintain dealer records and keep track of financial activities in one workspace.",
    features: [
      "Dealer records",
      "Deal organisation",
      "Financial tracking",
    ],
    tag: "WHOLESALE OPERATIONS",
  },
  {
    number: "05",
    icon: "✦",
    title: "Diamond Manufacturers",
    description:
      "Bring greater organisation to business finances and maintain accessible records of transactions and business relationships.",
    features: [
      "Business records",
      "Payment management",
      "Financial overview",
    ],
    tag: "BUSINESS MANAGEMENT",
  },
  {
    number: "06",
    icon: "◈",
    title: "Diamond Importers & Exporters",
    description:
      "Keep business transactions, financial records and dealer information organised across your diamond trading activities.",
    features: [
      "Transaction records",
      "Dealer coordination",
      "Financial organisation",
    ],
    tag: "TRADE OPERATIONS",
  },
];

function IndustriesList() {
  return (
    <section className="industries-list-section">

      <div className="industries-section-heading industry-reveal">
        <div>
          <span className="industries-label">WHO WE SUPPORT</span>

          <h2>
            Designed around
            <br />
            <span>your business.</span>
          </h2>
        </div>

        <p>
          Explore the different business segments that can
          benefit from a more organised approach to financial
          management.
        </p>
      </div>

      <div className="industries-grid">
        {industries.map((industry, index) => (
          <article
            className="industry-card industry-reveal"
            key={industry.number}
            style={{ "--card-index": index }}
          >
            <div className="industry-card-top">
              <span className="industry-number">
                {industry.number}
              </span>

              <span className="industry-icon">
                {industry.icon}
              </span>
            </div>

            <span className="industry-tag">{industry.tag}</span>

            <h3>{industry.title}</h3>

            <p>{industry.description}</p>

            <div className="industry-card-divider"></div>

            <ul>
              {industry.features.map((feature) => (
                <li key={feature}>
                  <span>✓</span>
                  {feature}
                </li>
              ))}
            </ul>

            <div className="industry-card-bottom">
              <span>BUILT FOR BETTER MANAGEMENT</span>
              <span className="industry-card-arrow">↗</span>
            </div>
          </article>
        ))}
      </div>

    </section>
  );
}

export default IndustriesList;

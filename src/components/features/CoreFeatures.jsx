import React from "react";
import "./CoreFeatures.css";

const coreFeatures = [
  {
    number: "01",
    icon: "◇",
    title: "Deal Management",
    description:
      "Manage diamond buying and selling deals through a structured digital workspace. Keep transaction details and business records organized.",
    points: [
      "Organized deal records",
      "Buying and selling information",
      "Centralized deal tracking",
    ],
  },
  {
    number: "02",
    icon: "↗",
    title: "Brokerage Management",
    description:
      "Maintain clear records of brokerage activities and related financial information for better business visibility.",
    points: [
      "Brokerage records",
      "Commission tracking",
      "Financial information",
    ],
  },
  {
    number: "03",
    icon: "◎",
    title: "Dealer Management",
    description:
      "Organize dealer details and maintain structured business information for your professional network.",
    points: [
      "Dealer information",
      "Business contact records",
      "Centralized dealer details",
    ],
  },
  {
    number: "04",
    icon: "⇄",
    title: "Payment Management",
    description:
      "Keep payment information organized and maintain a clear overview of business-related financial transactions.",
    points: [
      "Payment records",
      "Transaction tracking",
      "Payment information",
    ],
  },
  {
    number: "05",
    icon: "▤",
    title: "Bookkeeping",
    description:
      "Replace scattered accounting books and spreadsheets with organized digital financial records.",
    points: [
      "Digital bookkeeping",
      "Financial entries",
      "Organized records",
    ],
  },
  {
    number: "06",
    icon: "◷",
    title: "Daily Finance Management",
    description:
      "Manage everyday financial activities and maintain a structured overview of your business finances.",
    points: [
      "Daily financial records",
      "Business finance overview",
      "Organized financial activity",
    ],
  },
];

function CoreFeatures() {
  return (
    <section className="core-redesign-section">

      <div className="core-redesign-heading feature-reveal">

        <div>
          <span className="redesign-eyebrow">
            PLATFORM CAPABILITIES
          </span>

          <h2>
            Everything connected.
            <br />
            <span>Every detail organized.</span>
          </h2>
        </div>

        <p>
          A connected set of business management modules built
          around the everyday requirements of diamond traders,
          brokers and retailers.
        </p>

      </div>

      <div className="core-redesign-grid">

        {coreFeatures.map((feature, index) => (

          <article
            className={`core-redesign-card feature-reveal core-redesign-card-${index + 1}`}
            key={feature.number}
            style={{ "--card-index": index }}
          >

            <div className="core-redesign-card-top">

              <span>
                {feature.number}
              </span>

              <span className="core-redesign-icon">
                {feature.icon}
              </span>

            </div>

            <h3>{feature.title}</h3>

            <p>{feature.description}</p>

            <ul>
              {feature.points.map((point) => (
                <li key={point}>
                  <span>↗</span>
                  {point}
                </li>
              ))}
            </ul>

            <span className="core-redesign-corner">
              {feature.number}
            </span>

          </article>

        ))}

      </div>

    </section>
  );
}

export default CoreFeatures;
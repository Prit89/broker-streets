
import React from "react";
import "./WhatYouWillSee.css";

const demoFeatures = [
  {
    number: "01",
    icon: "📊",
    title: "Deal Management",
    description:
      "Manage business deals, track transactions, and keep every deal organised in one place.",
  },
  {
    number: "02",
    icon: "🤝",
    title: "Dealer Management",
    description:
      "Maintain dealer information, manage business relationships, and access records easily.",
  },
  {
    number: "03",
    icon: "💳",
    title: "Payment Tracking",
    description:
      "Monitor pending payments, completed transactions, and outstanding balances with ease.",
  },
  {
    number: "04",
    icon: "📈",
    title: "Daily Finance",
    description:
      "Keep track of daily income, expenses, and financial activities from one dashboard.",
  },
  {
    number: "05",
    icon: "📉",
    title: "Analytics & Reports",
    description:
      "Understand your business performance through meaningful insights and detailed reports.",
  },
  {
    number: "06",
    icon: "📚",
    title: "Bookkeeping",
    description:
      "Maintain organised financial records and simplify your everyday bookkeeping process.",
  },
];

function WhatYouWillSee() {
  return (
    <section className="demo-preview-section">
      <div className="demo-preview-container">

        {/* Section Heading */}
        <div className="demo-preview-heading">
          <span className="demo-preview-label">
            WHAT YOU'LL EXPLORE
          </span>

          <h2>
            Discover What Broker Streets
            <span> Can Do for Your Business</span>
          </h2>

          <p>
            Get a closer look at the powerful tools designed to simplify
            your diamond business operations, manage finances, and keep
            everything organised in one place.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="demo-preview-grid">
          {demoFeatures.map((feature) => (
            <div className="demo-preview-card" key={feature.number}>
              <div className="demo-preview-card-top">
                <span className="demo-preview-icon">
                  {feature.icon}
                </span>

                <span className="demo-preview-number">
                  {feature.number}
                </span>
              </div>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>

              <div className="demo-preview-card-line"></div>
            </div>
          ))}
        </div>

        {/* Bottom Message */}
        <div className="demo-preview-bottom">
          <div>
            <h3>
              One Platform. Complete Business Visibility.
            </h3>

            <p>
              Bring your deals, dealers, payments, and finances together
              in one organised platform.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default WhatYouWillSee;

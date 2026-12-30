
import React from "react";
import { Link } from "react-router-dom";
import "./PricingPlans.css";

const plans = [
  {
    name: "Starter",
    subtitle: "For small diamond businesses and independent brokers.",
    description:
      "Everything you need to organise your daily business operations.",
    features: [
      "Deal management",
      "Dealer management",
      "Payment tracking",
      "Basic dashboard",
      "Daily finance records",
      "Standard support",
    ],
    button: "Get Started",
    type: "starter",
  },
  {
    name: "Professional",
    subtitle: "For growing diamond traders and brokerage firms.",
    description:
      "More control, deeper insights and better financial visibility.",
    features: [
      "Everything in Starter",
      "Advanced analytics",
      "Brokerage tracking",
      "Bookkeeping",
      "Detailed financial reports",
      "Priority support",
    ],
    button: "Choose Professional",
    type: "professional",
    popular: true,
  },
  {
    name: "Enterprise",
    subtitle: "For established businesses with specific requirements.",
    description:
      "A flexible solution built around your business needs.",
    features: [
      "Everything in Professional",
      "Customised workflows",
      "Business-specific solutions",
      "Advanced business requirements",
      "Dedicated assistance",
      "Custom onboarding",
    ],
    button: "Contact Sales",
    type: "enterprise",
  },
];

function PricingPlans() {
  return (
    <section className="pricing-plans-section" id="plans">

      <div className="pricing-plans-heading">
        <div>
          <span className="pricing-small-label">OUR PLANS</span>

          <h2>
            Find your way
            <br />
            <span>to better management.</span>
          </h2>
        </div>

        <p>
          From independent brokers to established diamond
          businesses, choose the level of support and
          functionality that suits your operations.
        </p>
      </div>

      <div className="pricing-container">

        {plans.map((plan, index) => (
          <div
            className={`pricing-card pricing-${plan.type}`}
            key={plan.name}
            style={{ "--card-delay": `${index * 130}ms` }}
          >

            {plan.popular && (
              <div className="popular-tag">
                ✦ MOST POPULAR
              </div>
            )}

            <div className="pricing-card-top">
              <span>PLAN / 0{index + 1}</span>

              <div className="plan-symbol">
                {index === 0 ? "◇" : index === 1 ? "✦" : "◈"}
              </div>
            </div>

            <h3>{plan.name}</h3>

            <p className="plan-subtitle">{plan.subtitle}</p>

            <p className="plan-description">{plan.description}</p>

            <div className="plan-divider"></div>

            <span className="features-heading">
              WHAT'S INCLUDED
            </span>

            <ul className="plan-features">
              {plan.features.map((feature) => (
                <li key={feature}>
                  <span className="feature-check">✓</span>
                  {feature}
                </li>
              ))}
            </ul>

            <Link
              to={index === 2 ? "/custom-solution" : "/contact"}
              className="pricing-btn"
            >
              {plan.button}
              <span>↗</span>
            </Link>

            <div className="pricing-card-bottom">
              <span>BROKER STREETS</span>
              <span>0{index + 1} / 03</span>
            </div>

          </div>
        ))}

      </div>
    </section>
  );
}

export default PricingPlans;

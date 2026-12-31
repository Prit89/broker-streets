
import React from "react";
import { Link } from "react-router-dom";
import "./PricingPlans.css";

const plans = [
  {
    name: "Basic",
    subtitle: "For small diamond businesses and independent brokers.",
    description: "Everything you need to organise your daily business operations.",
    features: [
      "Deal management",
      "Dealer management",
      "Payment tracking",
      "Basic dashboard",
      "Daily finance records",
      "Standard support",
    ],
    button: "Get Started",
    type: "basic",
  },
  {
    name: "Professional",
    subtitle: "For growing diamond traders and brokerage firms.",
    description: "More control, deeper insights and better financial visibility.",
    features: [
      "Everything in Basic",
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
    description: "A flexible solution built around your business needs.",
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
        <span className="pricing-small-label">
          SIMPLE & TRANSPARENT PLANS
        </span>

        <h2>
          The right plan for
          <br />
          <span>your business.</span>
        </h2>

        <p>
          Everything your diamond business needs to stay
          organised, manage operations and grow with confidence.
        </p>
      </div>

      <div className="pricing-container">

        {plans.map((plan) => (
          <div
            className={`pricing-card pricing-${plan.type}`}
            key={plan.name}
          >

            <div className="pricing-card-top">
              <h3>{plan.name}</h3>

              {plan.popular && (
                <span className="popular-tag">
                  MOST POPULAR
                </span>
              )}
            </div>

            <p className="plan-subtitle">
              {plan.subtitle}
            </p>

            <div className="pricing-price">
              <h4>
                {plan.type === "enterprise" ? "Custom" : "Let's talk"}
              </h4>
              <span>
                {plan.type === "enterprise"
                  ? "Tailored pricing"
                  : "Find the right solution"}
              </span>
            </div>

            <p className="plan-description">
              {plan.description}
            </p>

            <Link
              to={
                plan.type === "enterprise"
                  ? "/custom-solution"
                  : "/contact"
              }
              className="pricing-btn"
            >
              {plan.button}
              <span>↗</span>
            </Link>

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

          </div>
        ))}

      </div>

      <div className="pricing-bottom-note">
        <p>
          Need something different?
          <Link to="/contact"> Let's talk about your requirements ↗</Link>
        </p>
      </div>

    </section>
  );
}

export default PricingPlans;

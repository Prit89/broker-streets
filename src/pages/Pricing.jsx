
import React from "react";

const plans = [
  {
    name: "Starter",
    subtitle: "For small diamond businesses and independent brokers.",
    features: [
      "Deal management",
      "Dealer management",
      "Payment tracking",
      "Basic dashboard",
      "Daily finance records",
      "Standard support",
    ],
    button: "Get Started",
  },
  {
    name: "Professional",
    subtitle: "For growing diamond traders and brokerage firms.",
    features: [
      "Everything in Starter",
      "Advanced analytics",
      "Brokerage tracking",
      "Bookkeeping",
      "Detailed financial reports",
      "Priority support",
    ],
    button: "Choose Professional",
    popular: true,
  },
  {
    name: "Enterprise",
    subtitle: "For established businesses with specific requirements.",
    features: [
      "Everything in Professional",
      "Customised workflows",
      "Business-specific solutions",
      "Advanced business requirements",
      "Dedicated assistance",
      "Custom onboarding",
    ],
    button: "Contact Sales",
  },
];

function Pricing() {
  return (
    <main className="pricing-page">
      <section className="pricing-hero">
        <span className="section-tag">SIMPLE & TRANSPARENT PRICING</span>
        <h1>Plans designed for your diamond business.</h1>
        <p>
          Choose a solution that fits your business operations.
          Manage deals, dealers and finances with greater clarity.
        </p>
      </section>

      <section className="pricing-container">
        {plans.map((plan, index) => (
          <div
            className={`pricing-card ${
              plan.popular ? "popular" : ""
            }`}
            key={plan.name}
          >
            {plan.popular && (
              <span className="popular-tag">RECOMMENDED</span>
            )}

            <h2>{plan.name}</h2>
            <p className="plan-subtitle">{plan.subtitle}</p>

            <div className="plan-divider"></div>

            <ul>
              {plan.features.map((feature) => (
                <li key={feature}>
                  <span>✓</span> {feature}
                </li>
              ))}
            </ul>

            <a
              href={index === 2 ? "/custom-solution" : "/contact"}
              className="pricing-btn"
            >
              {plan.button}
            </a>
          </div>
        ))}
      </section>

      <section className="custom-pricing">
        <h2>Need something different?</h2>
        <p>
          Every diamond business works differently.
          Let's discuss a solution that matches your requirements.
        </p>
        <a href="/custom-solution">Request a Custom Solution →</a>
      </section>
    </main>
  );
}

export default Pricing;

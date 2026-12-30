import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import "./Pricing.css";

// Pricing Plans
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

// =========================
// BENEFITS
// =========================

const benefits = [
  {
    number: "01",
    title: "Built for Diamond Businesses",
    description:
      "Features designed around the way diamond traders, brokers and retailers work.",
  },
  {
    number: "02",
    title: "Centralised Management",
    description:
      "Manage deals, dealers, payments and financial records in one organised workspace.",
  },
  {
    number: "03",
    title: "Room to Grow",
    description:
      "Choose a solution that supports your current operations and evolving requirements.",
  },
];

// =========================
// PRICING COMPONENT
// =========================

function Pricing() {
  // Scroll reveal animation
  useEffect(() => {
    const elements = document.querySelectorAll(".pricing-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("pricing-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="pricing-page">

      {/* ==================================
          HERO SECTION
      ================================== */}

     
<section className="pricing-hero pricing-hero-new">

  <div className="pricing-hero-bg">
    <div className="pricing-orb pricing-orb-one"></div>
    <div className="pricing-orb pricing-orb-two"></div>
  </div>

  {/* LEFT CONTENT */}

  <div className="pricing-hero-content pricing-reveal">

    <span className="pricing-tag">
      <span className="tag-dot"></span>
      PRICING BUILT FOR THE DIAMOND INDUSTRY
    </span>

    <h1>
      Business management,
      <br />
      <span>made simpler.</span>
    </h1>

    <p>
      From independent brokers to growing diamond businesses,
      find the right solution to manage your deals, dealers
      and finances in one organised workspace.
    </p>

    <div className="pricing-hero-actions">

      <Link to="/contact" className="pricing-primary-btn">
        Discuss Your Requirements <span>↗</span>
      </Link>

      <a href="#plans" className="pricing-text-btn">
        Explore Our Plans <span>↓</span>
      </a>

    </div>

    <div className="pricing-hero-highlights">

      <div className="hero-highlight">
        <span className="highlight-icon">◇</span>
        <div>
          <strong>Deal Management</strong>
          <small>Organised transactions</small>
        </div>
      </div>

      <div className="hero-highlight">
        <span className="highlight-icon">↗</span>
        <div>
          <strong>Financial Clarity</strong>
          <small>Better financial visibility</small>
        </div>
      </div>

      <div className="hero-highlight">
        <span className="highlight-icon">▤</span>
        <div>
          <strong>Business Insights</strong>
          <small>Information in one place</small>
        </div>
      </div>

    </div>

  </div>

  {/* RIGHT DASHBOARD PREVIEW */}

  <div className="pricing-dashboard-preview pricing-reveal">

    <div className="dashboard-preview-top">

      <div className="preview-brand">
        <span className="preview-brand-icon">◇</span>
        <strong>Broker Streets</strong>
      </div>

      <div className="preview-top-right">
        <span>BUSINESS OVERVIEW</span>
        <span className="preview-status">
          <i></i> Workspace
        </span>
      </div>

    </div>

    <div className="dashboard-preview-body">

      <div className="preview-sidebar">

        <span className="preview-sidebar-label">WORKSPACE</span>

        <div className="preview-nav-item selected">
          <span>▦</span> Dashboard
        </div>

        <div className="preview-nav-item">
          <span>◇</span> Deals
        </div>

        <div className="preview-nav-item">
          <span>♙</span> Dealers
        </div>

        <div className="preview-nav-item">
          <span>↗</span> Payments
        </div>

        <div className="preview-nav-item">
          <span>▤</span> Bookkeeping
        </div>

        <div className="preview-nav-item">
          <span>◷</span> Daily Finance
        </div>

      </div>

      <div className="preview-main">

        <div className="preview-main-heading">
          <div>
            <span>OVERVIEW</span>
            <h3>Business Dashboard</h3>
          </div>

          <span className="preview-date">
            Business workspace
          </span>
        </div>

        <div className="preview-kpi-grid">

          <div className="preview-kpi">
            <span>Total Deals</span>
            <strong>Manage</strong>
            <small>Buying & selling records</small>
          </div>

          <div className="preview-kpi">
            <span>Payments</span>
            <strong>Track</strong>
            <small>Payment information</small>
          </div>

          <div className="preview-kpi">
            <span>Dealers</span>
            <strong>Organise</strong>
            <small>Business connections</small>
          </div>

        </div>

        <div className="preview-bottom-grid">

          <div className="preview-chart">

            <div className="preview-chart-heading">
              <strong>Financial Overview</strong>
              <span>Business activity</span>
            </div>

            <div className="preview-chart-bars">
              <i style={{ height: "40%" }}></i>
              <i style={{ height: "65%" }}></i>
              <i style={{ height: "50%" }}></i>
              <i style={{ height: "80%" }}></i>
              <i style={{ height: "60%" }}></i>
              <i style={{ height: "90%" }}></i>
              <i style={{ height: "72%" }}></i>
              <i style={{ height: "100%" }}></i>
            </div>

          </div>

          <div className="preview-summary">
            <strong>Everything connected.</strong>

            <p>
              Deals, payments and financial records
              organised in one workspace.
            </p>

            <span>BUILT FOR DIAMOND BUSINESSES ↗</span>
          </div>

        </div>

      </div>

    </div>

  </div>

</section>

      {/* ==================================
          PRICING PLANS SECTION
      ================================== */}

      <section className="pricing-plans-section" id="plans">

        <div className="pricing-section-heading pricing-reveal">

          <div>
            <span className="pricing-small-label">
              OUR PLANS
            </span>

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

        {/* Pricing Cards */}

        <div className="pricing-container">

          {plans.map((plan, index) => (

            <div
              className={`pricing-card pricing-${plan.type} pricing-reveal`}
              key={plan.name}
              style={{
                "--card-delay": `${index * 130}ms`,
              }}
            >

              {plan.popular && (
                <div className="popular-tag">
                  <span>✦</span> MOST POPULAR
                </div>
              )}

              <div className="pricing-card-top">

                <div className="plan-number">
                  PLAN / 0{index + 1}
                </div>

                <div className="plan-symbol">
                  {index === 0
                    ? "◇"
                    : index === 1
                    ? "✦"
                    : "◈"}
                </div>

              </div>

              <h3>{plan.name}</h3>

              <p className="plan-subtitle">
                {plan.subtitle}
              </p>

              <p className="plan-description">
                {plan.description}
              </p>

              <div className="plan-divider"></div>

              <span className="features-heading">
                WHAT'S INCLUDED
              </span>

              <ul className="plan-features">

                {plan.features.map((feature, featureIndex) => (

                  <li
                    key={feature}
                    style={{
                      "--feature-delay": `${featureIndex * 65}ms`,
                    }}
                  >
                    <span className="feature-check">✓</span>
                    {feature}
                  </li>

                ))}

              </ul>

              <Link
                to={
                  index === 2
                    ? "/custom-solution"
                    : "/contact"
                }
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

      {/* ==================================
          BENEFITS SECTION
      ================================== */}

      <section className="pricing-benefits">

        <div className="benefits-heading pricing-reveal">

          <span className="pricing-small-label">
            WHY BROKER STREETS
          </span>

          <h2>
            More than just
            <br />
            <span>financial management.</span>
          </h2>

        </div>

        <div className="benefits-list">

          {benefits.map((benefit) => (

            <div
              className="benefit-item pricing-reveal"
              key={benefit.number}
            >

              <span className="benefit-number">
                {benefit.number}
              </span>

              <div className="benefit-content">

                <h3>{benefit.title}</h3>

                <p>{benefit.description}</p>

              </div>

              <span className="benefit-arrow">
                ↗
              </span>

            </div>

          ))}

        </div>
      </section>

      {/* ==================================
          CUSTOM SOLUTION SECTION
      ================================== */}

      <section className="custom-pricing-section">

        <div className="custom-pricing-card pricing-reveal">

          {/* Background Decorations */}

          <div className="custom-card-decoration">
            <div className="custom-decoration-circle"></div>
            <div className="custom-decoration-circle circle-two"></div>
          </div>

          {/* Custom Content */}

          <div className="custom-content">

            <span className="custom-tag">
              HAVE UNIQUE REQUIREMENTS?
            </span>

            <h2>
              Your business is unique.
              <br />
              <span>Your solution should be too.</span>
            </h2>

            <p>
              Whether you need customised workflows, specific
              business features or a tailored setup, let's
              create a solution around your requirements.
            </p>

            <Link
              to="/custom-solution"
              className="custom-pricing-btn"
            >
              Request a Custom Solution <span>↗</span>
            </Link>

          </div>

          {/* Side Text */}

          <div className="custom-side-text">

            <span>BUILT AROUND</span>

            <strong>
              YOUR
              <br />
              BUSINESS.
            </strong>

            <span>NOT THE OTHER WAY AROUND.</span>

          </div>

        </div>
      </section>

    </main>
  );
}

export default Pricing;


import React from "react";
import { Link } from "react-router-dom";

function Features() {
  const coreFeatures = [
    {
      number: "01",
      icon: "◇",
      title: "Deal Management",
      description:
        "Organize diamond buying and selling deals in one place. Maintain structured records of business transactions and deal-related information.",
      points: [
        "Organized deal records",
        "Buying and selling information",
        "Centralized deal management",
      ],
    },
    {
      number: "02",
      icon: "↗",
      title: "Brokerage Management",
      description:
        "Keep brokerage-related financial information organized and maintain better visibility into brokerage activities.",
      points: [
        "Brokerage records",
        "Financial tracking",
        "Organized brokerage information",
      ],
    },
    {
      number: "03",
      icon: "◎",
      title: "Dealer Management",
      description:
        "Maintain business information about dealers and keep important business relationships organized.",
      points: [
        "Dealer information",
        "Business records",
        "Centralized dealer details",
      ],
    },
    {
      number: "04",
      icon: "⇄",
      title: "Payment Management",
      description:
        "Organize payment-related information and maintain a clearer view of business financial activities.",
      points: [
        "Payment records",
        "Financial tracking",
        "Payment information management",
      ],
    },
    {
      number: "05",
      icon: "▤",
      title: "Bookkeeping",
      description:
        "Move away from scattered accounting books and spreadsheets towards organized digital financial records.",
      points: [
        "Digital bookkeeping",
        "Organized financial entries",
        "Centralized records",
      ],
    },
    {
      number: "06",
      icon: "◷",
      title: "Daily Finance Management",
      description:
        "Keep daily business financial information organized and make it easier to understand ongoing financial activities.",
      points: [
        "Daily financial records",
        "Business finance overview",
        "Organized financial information",
      ],
    },
  ];

  const advantages = [
    {
      title: "Less Manual Work",
      description:
        "Reduce dependence on scattered spreadsheets, physical books and conversations for maintaining business information.",
    },
    {
      title: "Centralized Information",
      description:
        "Bring important deals, dealers, brokerage and payment information together in one workspace.",
    },
    {
      title: "Better Financial Clarity",
      description:
        "Maintain organized records to understand your business financial position more clearly.",
    },
    {
      title: "Structured Business Records",
      description:
        "Keep business information organized and accessible for easier financial management.",
    },
  ];

  const deploymentFeatures = [
    {
      title: "Business Branding",
      description:
        "Configure the platform with your business-specific branding and identity.",
    },
    {
      title: "Custom Logo & Colours",
      description:
        "Use your own business logo and customized brand colours.",
    },
    {
      title: "Business-Specific Domain",
      description:
        "Get a deployment configured with your business-specific domain.",
    },
    {
      title: "Business Information",
      description:
        "Configure business details and platform settings according to your requirements.",
    },
    {
      title: "Configurable User Access",
      description:
        "Configure user access according to the needs of your business.",
    },
    {
      title: "Dedicated Financial Database",
      description:
        "Each business deployment has its own business-specific financial database.",
    },
  ];

  return (
    <main className="features-page">

      {/* HERO */}

      <section className="features-hero">

        <div className="features-hero-content">

          <span className="eyebrow">
            PLATFORM FEATURES
          </span>

          <h1>
            Everything Your
            <br />
            <span>Diamond Business</span>
            <br />
            Needs to Stay Organized.
          </h1>

          <p>
            From managing deals and brokerage to payments,
            bookkeeping and daily finances, Broker Streets
            brings essential financial management activities
            together in one centralized platform.
          </p>

          <div className="features-hero-actions">

            <Link to="/demo" className="button-primary">
              Book a Demo ↗
            </Link>

            <Link to="/how-it-works" className="button-outline">
              How It Works →
            </Link>

          </div>

        </div>

        <div className="features-hero-visual">

          <div className="features-visual-top">
            <span>ONE CENTRALIZED WORKSPACE</span>
            <span className="features-live-dot"></span>
          </div>

          <h3>Business Management</h3>

          <p>
            Your essential business activities, organized in one place.
          </p>

          <div className="features-visual-list">

            {[
              "Deal Management",
              "Brokerage Management",
              "Dealer Management",
              "Payment Management",
              "Bookkeeping",
              "Daily Finances",
            ].map((item, index) => (

              <div className="features-visual-item" key={item}>

                <span className="features-item-number">
                  0{index + 1}
                </span>

                <span>{item}</span>

                <span className="features-item-arrow">↗</span>

              </div>

            ))}

          </div>

          <div className="features-visual-footer">
            Organized. Connected. Business-focused.
          </div>

        </div>

      </section>


      {/* INTRO */}

      <section className="features-intro">

        <span className="eyebrow">
          DESIGNED FOR THE DIAMOND INDUSTRY
        </span>

        <h2>
          Financial Management,
          <br />
          <span>Made More Organized.</span>
        </h2>

        <p>
          Diamond trading involves multiple deals, brokers,
          dealers and financial transactions. Traditional
          methods can make information difficult to organize
          and maintain. Broker Streets provides a centralized
          digital workspace to manage these activities more
          efficiently.
        </p>

      </section>


      {/* CORE FEATURES */}

      <section className="core-features-section">

        <div className="features-section-heading">

          <div>
            <span className="eyebrow">
              CORE PLATFORM CAPABILITIES
            </span>

            <h2>
              Manage Every Important
              <br />
              Part of Your Business.
            </h2>
          </div>

          <p>
            Essential tools designed around the financial
            management requirements of diamond traders,
            brokers and retailers.
          </p>

        </div>

        <div className="core-features-grid">

          {coreFeatures.map((feature) => (

            <article
              className="core-feature-card"
              key={feature.number}
            >

              <div className="core-feature-top">

                <span>{feature.number}</span>

                <span className="core-feature-icon">
                  {feature.icon}
                </span>

              </div>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>

              <ul>
                {feature.points.map((point) => (
                  <li key={point}>
                    <span>✓</span>
                    {point}
                  </li>
                ))}
              </ul>

            </article>

          ))}

        </div>

      </section>


      {/* BUSINESS ADVANTAGES */}

      <section className="features-advantages">

        <div className="advantages-content">

          <span className="eyebrow">
            A MORE ORGANIZED APPROACH
          </span>

          <h2>
            Move Beyond
            <br />
            Traditional
            <br />
            <span>Financial Management.</span>
          </h2>

          <p>
            Replace fragmented financial management methods
            with a centralized digital workspace designed
            around your diamond business.
          </p>

        </div>

        <div className="advantages-list">

          {advantages.map((item, index) => (

            <div className="advantage-item" key={item.title}>

              <span className="advantage-number">
                0{index + 1}
              </span>

              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

            </div>

          ))}

        </div>

      </section>


      {/* REPORTS AND ANALYTICS */}

      <section className="features-analytics">

        <div className="analytics-content">

          <span className="eyebrow">
            FINANCIAL VISIBILITY
          </span>

          <h2>
            Understand Your
            <br />
            <span>Financial Position.</span>
          </h2>

          <p>
            Organized financial data, reports and visual
            analytics help businesses gain a clearer
            understanding of their financial activities
            and overall financial position.
          </p>

          <ul>
            <li>Organized financial information</li>
            <li>Business reports</li>
            <li>Visual financial analytics</li>
            <li>Better financial visibility</li>
          </ul>

        </div>

        <div className="analytics-visual">

          <div className="analytics-card">

            <span className="analytics-label">
              FINANCIAL OVERVIEW
            </span>

            <h3>Business Insights</h3>

            <div className="analytics-placeholder">

              <div className="analytics-bars">
                {[35, 55, 45, 70, 58, 85, 65, 95].map(
                  (height, index) => (
                    <div
                      key={index}
                      style={{ height: `${height}%` }}
                    />
                  )
                )}
              </div>

            </div>

            <div className="analytics-bottom">

              <span>Financial Data</span>
              <span>Reports & Analytics</span>

            </div>

          </div>

          <p className="analytics-disclaimer">
            Illustrative visual representation
          </p>

        </div>

      </section>


      {/* INDIVIDUAL DEPLOYMENT */}

      <section className="deployment-section">

        <div className="deployment-heading">

          <span className="eyebrow">
            CONFIGURED FOR YOUR BUSINESS
          </span>

          <h2>
            One Core Platform.
            <br />
            <span>Your Own Business Deployment.</span>
          </h2>

          <p>
            Broker Streets follows a common product architecture
            with individual business deployments. The core
            platform and functionalities remain the same,
            while each business receives its own configured
            environment.
          </p>

        </div>

        <div className="deployment-grid">

          {deploymentFeatures.map((item, index) => (

            <div className="deployment-card" key={item.title}>

              <span className="deployment-number">
                0{index + 1}
              </span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

            </div>

          ))}

        </div>

        <div className="deployment-note">
          <span>◇</span>

          <p>
            A common platform experience with business-specific
            configuration and deployment.
          </p>

        </div>

      </section>


      {/* CTA */}

      <section className="features-cta">

        <span className="eyebrow">
          DISCOVER BROKER STREETS
        </span>

        <h2>
          Bring Your Diamond
          <br />
          Business Management Together.
        </h2>

        <p>
          Explore how Broker Streets can help organize
          your business financial activities.
        </p>

        <Link to="/demo" className="cta-white-button">
          Book a Demo ↗
        </Link>

      </section>

    </main>
  );
}

export default Features;

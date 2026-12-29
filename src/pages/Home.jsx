
import React from "react";
import { Link } from "react-router-dom";

function Home() {
  const features = [
    {
      number: "01",
      title: "Financial Management",
      description:
        "Keep your business finances organized with a centralized financial management system.",
      icon: "↗",
    },
    {
      number: "02",
      title: "Transaction Tracking",
      description:
        "Maintain clear records of business transactions and monitor financial activities.",
      icon: "⇄",
    },
    {
      number: "03",
      title: "Client Management",
      description:
        "Manage client details, business relationships and important contact information.",
      icon: "◎",
    },
    {
      number: "04",
      title: "Reports & Insights",
      description:
        "Understand your business activities through organized financial information.",
      icon: "▤",
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Connect",
      description:
        "Bring your business information and financial records together.",
    },
    {
      number: "02",
      title: "Manage",
      description:
        "Organize transactions, payments and client information.",
    },
    {
      number: "03",
      title: "Monitor",
      description:
        "Review your business activities and stay informed.",
    },
  ];

  const benefits = [
    "Centralized business information",
    "Organized financial records",
    "Simplified transaction management",
    "Better visibility into business activities",
    "Convenient access to important information",
    "Streamlined business operations",
  ];

  return (
    <main>

      {/* HERO SECTION */}

      <section className="hero-section">

        <div className="hero-content">

          <span className="eyebrow">
            FINANCIAL MANAGEMENT FOR DIAMOND BUSINESSES
          </span>

          <h1>
            Bringing Clarity to
            <br />
            <span>Diamond Business</span>
            <br />
            Management.
          </h1>

          <p>
            A smarter way to organize financial records,
            manage transactions and simplify business
            operations in the diamond industry.
          </p>

          <div className="hero-actions">
            <Link to="/demo" className="button-primary">
              Book a Demo ↗
            </Link>

            <Link to="/how-it-works" className="button-outline">
              Discover the Platform →
            </Link>
          </div>

          <div className="hero-note">
            <span>Built for diamond businesses</span>
            <span className="note-divider">•</span>
            <span>Designed for better management</span>
          </div>

        </div>

        <div className="hero-visual">

          <div className="hero-visual-label">
            <span className="visual-dot"></span>
            BUSINESS MANAGEMENT OVERVIEW
          </div>

          <div className="visual-main-card">

            <div className="visual-card-header">
              <div>
                <span className="visual-small-label">
                  YOUR BUSINESS
                </span>
                <h3>Management Overview</h3>
              </div>

              <span className="visual-icon">✦</span>
            </div>

            <div className="visual-divider"></div>

            <div className="visual-info-grid">

              <div className="visual-info-card">
                <span>Transactions</span>
                <strong>Records</strong>
                <small>Organized business activity</small>
              </div>

              <div className="visual-info-card">
                <span>Financials</span>
                <strong>Overview</strong>
                <small>Centralized information</small>
              </div>

              <div className="visual-info-card">
                <span>Clients</span>
                <strong>Directory</strong>
                <small>Business relationships</small>
              </div>

              <div className="visual-info-card">
                <span>Reports</span>
                <strong>Insights</strong>
                <small>Business information</small>
              </div>

            </div>

            <div className="visual-bottom">
              <div className="visual-bottom-icon">◇</div>
              <div>
                <strong>Everything in one place.</strong>
                <p>Manage your business with greater clarity.</p>
              </div>
            </div>

          </div>

          <div className="visual-decoration visual-decoration-one"></div>
          <div className="visual-decoration visual-decoration-two"></div>

        </div>

      </section>


      {/* INTRODUCTION */}

      <section className="home-intro">

        <span className="eyebrow">INTRODUCING BROKER STREETS</span>

        <h2>
          Built Around the Way
          <br />
          <span>Diamond Businesses Work.</span>
        </h2>

        <p>
          Managing a diamond business involves multiple clients,
          transactions and financial activities. Keeping everything
          organized is essential. Broker Streets brings these
          business activities into one platform to make management
          more structured and convenient.
        </p>

        <Link to="/about" className="text-link">
          Learn More About Us →
        </Link>

      </section>


      {/* FEATURES */}

      <section className="home-features">

        <div className="home-section-heading">

          <div>
            <span className="eyebrow">WHAT WE OFFER</span>

            <h2>
              Everything You Need.
              <br />
              <span>One Connected Platform.</span>
            </h2>
          </div>

          <p>
            Simplify your business workflow with tools
            designed around essential diamond business
            management activities.
          </p>

        </div>

        <div className="feature-grid">

          {features.map((feature) => (
            <div className="home-feature-card" key={feature.number}>

              <div className="feature-card-top">
                <span className="feature-number">
                  {feature.number}
                </span>

                <span className="feature-symbol">
                  {feature.icon}
                </span>
              </div>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>

              <Link to="/features" className="feature-link">
                Explore Feature →
              </Link>

            </div>
          ))}

        </div>

        <div className="features-bottom-link">
          <Link to="/features" className="text-link">
            Explore All Features →
          </Link>
        </div>

      </section>


      {/* HOW IT WORKS */}

      <section className="home-process">

        <div className="process-heading">
          <span className="eyebrow">SIMPLE BY DESIGN</span>

          <h2>
            A Better Way to
            <br />
            <span>Manage Your Business.</span>
          </h2>

          <p>
            A straightforward approach to organizing
            and managing your business activities.
          </p>
        </div>

        <div className="process-grid">

          {steps.map((step) => (
            <div className="process-card" key={step.number}>

              <span className="process-number">
                {step.number}
              </span>

              <div className="process-line"></div>

              <h3>{step.title}</h3>

              <p>{step.description}</p>

            </div>
          ))}

        </div>

        <div className="process-action">
          <Link to="/how-it-works" className="button-outline">
            See How It Works →
          </Link>
        </div>

      </section>


      {/* BENEFITS */}

      <section className="home-benefits">

        <div className="benefits-content">

          <span className="eyebrow">
            WHY BROKER STREETS
          </span>

          <h2>
            More Clarity.
            <br />
            Better Business
            <br />
            <span>Management.</span>
          </h2>

          <p>
            Focus on your business while keeping important
            information organized and accessible through
            a centralized platform.
          </p>

          <Link to="/demo" className="button-primary">
            Experience Broker Streets ↗
          </Link>

        </div>

        <div className="benefits-list">

          {benefits.map((benefit, index) => (
            <div className="benefit-item" key={index}>

              <span className="benefit-check">✓</span>

              <span>{benefit}</span>

            </div>
          ))}

        </div>

      </section>


      {/* FINAL CTA */}

      <section className="home-cta">

        <span className="eyebrow">
          LET'S MOVE FORWARD
        </span>

        <h2>
          Ready to Simplify
          <br />
          Your Business Management?
        </h2>

        <p>
          Discover a more organized approach to managing
          your diamond business.
        </p>

        <Link to="/demo" className="cta-white-button">
          Book Your Demo ↗
        </Link>

      </section>


      {/* FOOTER */}

      <footer className="home-footer">

        <div className="footer-main">

          <div className="footer-brand">

            <Link to="/" className="footer-logo">
              BROKER <strong>STREETS</strong>
            </Link>

            <p>
              Simplifying financial management and
              business operations for the diamond industry.
            </p>

          </div>

          <div className="footer-column">

            <h4>Explore</h4>

            <Link to="/">Home</Link>
            <Link to="/features">Features</Link>
            <Link to="/pricing">Pricing</Link>
            <Link to="/about">About Us</Link>

          </div>

          <div className="footer-column">

            <h4>Resources</h4>

            <Link to="/how-it-works">How It Works</Link>
            <Link to="/industries">Industries</Link>
            <Link to="/faq">FAQ</Link>
            <Link to="/security">Security</Link>

          </div>

          <div className="footer-column">

            <h4>Get Started</h4>

            <Link to="/demo">Book a Demo</Link>
            <Link to="/contact">Contact Us</Link>

          </div>

        </div>

        <div className="footer-bottom">

          <span>
            © {new Date().getFullYear()} Broker Streets. All rights reserved.
          </span>

          <span>
            Built for Better Business Management.
          </span>

        </div>

      </footer>

    </main>
  );
}

export default Home;

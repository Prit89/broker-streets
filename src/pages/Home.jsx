
import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const modules = [
  {
    number: "01",
    icon: "◇",
    title: "Deals Management",
    description:
      "Organize diamond deals, track transactions and maintain a clear record of every business agreement.",
    items: ["Deal records", "Transaction details", "Deal tracking"],
  },
  {
    number: "02",
    icon: "◎",
    title: "Dealer Management",
    description:
      "Keep dealer information, business relationships and contact details organized in one place.",
    items: ["Dealer directory", "Contact information", "Business records"],
  },
  {
    number: "03",
    icon: "⇄",
    title: "Payments Management",
    description:
      "Monitor payment records, outstanding amounts and payment activities across your business.",
    items: ["Payment records", "Payment status", "Outstanding balances"],
  },
  {
    number: "04",
    icon: "▤",
    title: "Daily Finance",
    description:
      "Maintain organized financial records and keep track of everyday business transactions.",
    items: ["Daily entries", "Financial records", "Expense tracking"],
  },
  {
    number: "05",
    icon: "⌁",
    title: "Analytics & Reports",
    description:
      "Understand business performance through organized financial information and reports.",
    items: ["Financial overview", "Business reports", "Activity insights"],
  },
];

const benefits = [
  "One centralized business workspace",
  "Organized deal and payment records",
  "Better visibility into transactions",
  "Simplified dealer management",
  "Convenient financial monitoring",
  "More structured business operations",
];

const chartBars = [
  42, 65, 48, 78, 55, 88,
  68, 95, 72, 85, 62, 100,
];

function FloatingDiamonds() {
  return (
    <div className="bs-diamond-background" aria-hidden="true">
      <span className="bs-floating-diamond diamond-one" />
      <span className="bs-floating-diamond diamond-two" />
      <span className="bs-floating-diamond diamond-three" />
      <span className="bs-floating-diamond diamond-four" />
      <span className="bs-floating-diamond diamond-five" />
      <span className="bs-floating-diamond diamond-six" />

      <span className="bs-diamond-sparkle sparkle-one">✦</span>
      <span className="bs-diamond-sparkle sparkle-two">✧</span>
      <span className="bs-diamond-sparkle sparkle-three">✦</span>
      <span className="bs-diamond-sparkle sparkle-four">✧</span>
    </div>
  );
}

function DashboardPreview() {
  const platformModules = [
    "Deals",
    "Dealers",
    "Payments",
    "Daily Finance",
    "Analytics",
  ];

  return (
    <div className="bs-hero-visual">
      <div className="bs-dashboard-window">

        <div className="bs-dashboard-topbar">
          <div className="bs-window-dots">
            <i />
            <i />
            <i />
          </div>

          <span>BUSINESS OVERVIEW</span>

          <span className="bs-dashboard-live">
            <i /> Dashboard
          </span>
        </div>

        <div className="bs-dashboard-body">

          <div className="bs-dashboard-heading">
            <div>
              <span>OVERVIEW</span>
              <h3>Welcome to your workspace</h3>
              <p>Manage your business activities in one place.</p>
            </div>

            <span className="bs-dashboard-avatar">BS</span>
          </div>

          <div className="bs-dashboard-stat-grid">
            {[
              ["Total Deals", "--", "Deal records"],
              ["Dealers", "--", "Business contacts"],
              ["Payments", "--", "Payment records"],
            ].map(([title, value, description]) => (
              <div className="bs-dashboard-stat" key={title}>
                <span>{title}</span>
                <strong>{value}</strong>
                <small>{description}</small>
              </div>
            ))}
          </div>

          <div className="bs-dashboard-lower">

            <div className="bs-dashboard-chart">
              <div className="bs-chart-heading">
                <div>
                  <strong>Financial Overview</strong>
                  <small>Business activity overview</small>
                </div>
                <span>Overview</span>
              </div>

              <div className="bs-chart-area">
                {chartBars.map((height, index) => (
                  <div
                    key={index}
                    className="bs-chart-column"
                    style={{
                      "--bar-height": `${height}%`,
                      "--bar-delay": `${index * 80}ms`,
                    }}
                  />
                ))}
              </div>

              <div className="bs-chart-months">
                {["Jan", "Mar", "May", "Jul", "Sep", "Dec"].map(
                  (month) => <span key={month}>{month}</span>
                )}
              </div>
            </div>

            <div className="bs-dashboard-activity">
              <strong>Platform Modules</strong>

              {platformModules.map((item, index) => (
                <div className="bs-activity-row" key={item}>
                  <span className="bs-activity-dot" />
                  <span>{item}</span>
                  <span>→</span>
                </div>
              ))}
            </div>

          </div>

          <div className="bs-dashboard-bottom">
            <span>◇</span>
            Your business information, organized.
          </div>

        </div>
      </div>

      <div className="bs-hero-decoration bs-decoration-one" />
      <div className="bs-hero-decoration bs-decoration-two" />

      <div className="bs-floating-label">
        <span>◇</span>
        One Connected Workspace
      </div>
    </div>
  );
}

function Home() {
  useEffect(() => {
    const elements = document.querySelectorAll(
      ".bs-reveal, .bs-module-card, .bs-process-card, .bs-benefit-item"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("bs-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="bs-home">

      <FloatingDiamonds />

      {/* HERO SECTION */}

      <section className="bs-hero">

        <div className="bs-hero-content bs-hero-enter">

          <span className="bs-eyebrow bs-hero-eyebrow">
            <span className="bs-eyebrow-dot" />
            FINANCIAL MANAGEMENT FOR DIAMOND BUSINESSES
          </span>

          <h1>
            Your Diamond
            <br />
            Business. <span>Better</span>
            <br />
            <span>Connected.</span>
          </h1>

          <p>
            Manage deals, dealers, payments and business
            finances through one centralized platform.
            Bring greater organization and clarity to
            your diamond business.
          </p>

          <div className="bs-hero-actions">
            <Link to="/demo" className="bs-btn-primary">
              Book a Demo <span>↗</span>
            </Link>

            <Link to="/features" className="bs-btn-secondary">
              Explore Platform <span>→</span>
            </Link>
          </div>

          <div className="bs-hero-trust">
            <span>◆ Built for diamond businesses</span>
            <span>◆ Designed for better management</span>
          </div>

        </div>

        <DashboardPreview />

      </section>

      {/* INDUSTRY STRIP */}

    <section className="bs-industry-strip">
  <div className="bs-industry-heading">
    <span className="bs-industry-line"></span>
    <span>BUILT FOR THE DIAMOND INDUSTRY</span>
    <span className="bs-industry-line"></span>
  </div>

  <div className="bs-industry-marquee">
    <div className="bs-industry-track">
      {[1, 2].map((group) => (
        <div className="bs-industry-group" key={group}>
          <span className="bs-industry-item">◇ Diamond Traders</span>
          <span className="bs-industry-separator"></span>

          <span className="bs-industry-item">◇ Diamond Brokers</span>
          <span className="bs-industry-separator"></span>

          <span className="bs-industry-item">◇ Diamond Retailers</span>
          <span className="bs-industry-separator"></span>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* INTRODUCTION */}

      <section className="bs-intro bs-reveal">

        <div className="bs-intro-label">
          <span className="bs-eyebrow">THE NEED FOR CHANGE</span>
          <span className="bs-intro-index"></span>
        </div>

        <div className="bs-intro-grid">

          <h2>
            Business management
            <br />
            shouldn't be
            <br />
            <span>complicated.</span>
          </h2>

          <div>
            <p>
              Diamond businesses handle multiple deals,
              dealers, payments and financial activities
              every day.
            </p>

            <p>
              Managing these through scattered spreadsheets,
              WhatsApp conversations and physical records
              can make information difficult to organize
              and monitor.
            </p>

            <p className="bs-intro-highlight">
              Broker Streets brings these activities
              together in one organized digital workspace.
            </p>

            <Link to="/about" className="bs-text-link">
              Discover Broker Streets ↗
            </Link>
          </div>

        </div>

        <div className="bs-problem-grid">

          {[
            {
              number: "01",
              title: "Scattered Information",
              description: "Business details spread across multiple platforms.",
            },
            {
              number: "02",
              title: "Manual Record Keeping",
              description: "Traditional methods make information management harder.",
            },
            {
              number: "03",
              title: "Limited Visibility",
              description: "Keeping track of transactions and payments becomes difficult.",
            },
          ].map((item) => (
            <div className="bs-problem-card" key={item.number}>
              <span>{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}

        </div>

      </section>

      {/* PLATFORM MODULES */}

      <section className="bs-modules bs-reveal">

        <div className="bs-section-top">
          <div>
            <span className="bs-eyebrow">ONE CONNECTED WORKSPACE</span>

            <h2>
              Everything your
              <br />
              business needs. <span>Connected.</span>
            </h2>
          </div>

          <p>
            From managing business deals to monitoring
            financial activities, access your essential
            business management tools in one platform.
          </p>
        </div>

        <div className="bs-module-grid">

          {modules.map((module, index) => (
            <article
              className="bs-module-card"
              key={module.number}
              style={{ "--reveal-delay": `${index * 100}ms` }}
            >

              <div className="bs-module-top">
                <span>{module.number}</span>
                <span className="bs-module-icon">{module.icon}</span>
              </div>

              <h3>{module.title}</h3>

              <p>{module.description}</p>

              <ul>
                {module.items.map((item) => (
                  <li key={item}>
                    <span>✓</span> {item}
                  </li>
                ))}
              </ul>

              <Link to="/features" className="bs-module-link">
                Explore Module <span>↗</span>
              </Link>

            </article>
          ))}

        </div>

        <div className="bs-modules-footer">
          <span>ONE PLATFORM. MULTIPLE BUSINESS ACTIVITIES.</span>
          <Link to="/features">Explore All Features →</Link>
        </div>

      </section>

      {/* PRODUCT SHOWCASE */}

      <section className="bs-showcase bs-reveal">

        <div className="bs-showcase-content">

          <span className="bs-eyebrow">
            YOUR BUSINESS AT A GLANCE
          </span>

          <h2>
            Know what's happening
            <br />
            across your <span>business.</span>
          </h2>

          <p>
            Bring important business information into a
            structured workspace. Access deal records,
            dealer information, payments and financial
            activities without switching between multiple
            record-keeping methods.
          </p>

          <div className="bs-showcase-points">
            <div><span>✓</span> Centralized information</div>
            <div><span>✓</span> Organized business records</div>
            <div><span>✓</span> Convenient financial overview</div>
          </div>

          <Link to="/how-it-works" className="bs-btn-primary">
            See How It Works ↗
          </Link>

        </div>

        <div className="bs-showcase-visual">

          <div className="bs-showcase-card">

            <div className="bs-showcase-header">
              <div>
                <span>BUSINESS WORKSPACE</span>
                <h3>Manage with clarity.</h3>
              </div>
              <span className="bs-showcase-mark">BS.</span>
            </div>

            {[
              ["◇", "Deals Management", "Organized business transactions"],
              ["◎", "Dealer Management", "Connected business relationships"],
              ["⇄", "Payments", "Structured payment records"],
              ["▤", "Daily Finance", "Everyday financial activities"],
              ["⌁", "Analytics", "Business insights and reporting"],
            ].map(([icon, title, description]) => (
              <div className="bs-showcase-feature" key={title}>
                <span className="bs-showcase-feature-icon">{icon}</span>
                <div>
                  <strong>{title}</strong>
                  <small>{description}</small>
                </div>
                <span className="bs-showcase-arrow">→</span>
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* HOW IT WORKS */}

      <section className="bs-process bs-reveal">

        <div className="bs-process-heading">
          <span className="bs-eyebrow">SIMPLE BY DESIGN</span>

          <h2>
            A simpler approach to
            <br />
            <span>business management.</span>
          </h2>

          <p>
            Bring your essential business activities
            into a more structured workflow.
          </p>
        </div>

        <div className="bs-process-grid">

          {[
            {
              number: "01",
              title: "Bring Together",
              description:
                "Bring your business information and important records into one workspace.",
            },
            {
              number: "02",
              title: "Organize & Manage",
              description:
                "Manage deals, dealers, payments and everyday financial activities.",
            },
            {
              number: "03",
              title: "Review & Monitor",
              description:
                "Review organized records and stay informed about business activities.",
            },
          ].map((step, index) => (
            <div
              className="bs-process-card"
              key={step.number}
              style={{ "--reveal-delay": `${index * 120}ms` }}
            >
              <span>{step.number}</span>
              <div className="bs-process-line" />
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}

        </div>

        <div className="bs-process-action">
          <Link to="/how-it-works" className="bs-btn-secondary">
            Discover the Process →
          </Link>
        </div>

      </section>

      {/* BENEFITS */}

      <section className="bs-benefits bs-reveal">

        <div className="bs-benefits-content">

          <span className="bs-eyebrow">WHY BROKER STREETS</span>

          <h2>
            Less complexity.
            <br />
            More <span>clarity.</span>
          </h2>

          <p>
            A more organized way to manage your diamond
            business, helping you keep essential
            information accessible and business
            activities structured.
          </p>

          <Link to="/demo" className="bs-btn-primary">
            Experience Broker Streets ↗
          </Link>

        </div>

        <div className="bs-benefits-list">

          {benefits.map((benefit, index) => (
            <div
              className="bs-benefit-item"
              key={benefit}
              style={{ "--reveal-delay": `${index * 70}ms` }}
            >
              <span>✓</span>
              <p>{benefit}</p>
              <small>0{index + 1}</small>
            </div>
          ))}

        </div>

      </section>

      {/* FINAL CTA */}

      <section className="bs-final-cta bs-reveal">

        <div className="bs-cta-decoration" />

        <span className="bs-eyebrow">TAKE THE NEXT STEP</span>

        <h2>
          Bring your diamond
          <br />
          business together.
        </h2>

        <p>
          Discover a more organized way to manage
          your business with Broker Streets.
        </p>

        <Link to="/demo" className="bs-cta-button">
          Book Your Personalised Demo ↗
        </Link>

        <span className="bs-cta-bottom">
          BROKER STREETS · FINANCIAL MANAGEMENT FOR DIAMOND BUSINESSES
        </span>

      </section>

      {/* FOOTER */}

      <footer className="bs-footer">

        <div className="bs-footer-main">

          <div className="bs-footer-brand">
            <Link to="/" className="bs-footer-logo">
              BROKER <strong>STREETS.</strong>
            </Link>

            <p>
              Bringing clarity and organization to
              financial management for diamond businesses.
            </p>
          </div>

          <div className="bs-footer-column">
            <h4>Platform</h4>
            <Link to="/features">Features</Link>
            <Link to="/how-it-works">How It Works</Link>
            <Link to="/industries">Industries</Link>
            <Link to="/pricing">Pricing</Link>
          </div>

          <div className="bs-footer-column">
            <h4>Company</h4>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/faq">FAQ</Link>
            <Link to="/security">Security</Link>
          </div>

          <div className="bs-footer-column">
            <h4>Get Started</h4>
            <Link to="/demo">Book a Demo ↗</Link>
            <Link to="/contact">Contact Us</Link>
          </div>

        </div>

        <div className="bs-footer-bottom">
          <span>
            © {new Date().getFullYear()} Broker Streets. All rights reserved.
          </span>

          <span>Built for Better Business Management.</span>
        </div>

      </footer>

    </main>
  );
}

export default Home;

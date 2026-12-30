
import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import "./Features.css";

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

const advantages = [
  {
    number: "01",
    title: "Less Manual Work",
    description:
      "Reduce dependence on spreadsheets, physical books and scattered conversations.",
    icon: "↗",
  },
  {
    number: "02",
    title: "Centralized Information",
    description:
      "Bring deals, dealers, brokerage and payment information into one workspace.",
    icon: "◎",
  },
  {
    number: "03",
    title: "Better Financial Clarity",
    description:
      "Maintain organized records to understand your business financial position.",
    icon: "◇",
  },
  {
    number: "04",
    title: "Structured Business Records",
    description:
      "Keep essential business information accessible and easier to manage.",
    icon: "▤",
  },
];

function Features() {
  useEffect(() => {
    const elements = document.querySelectorAll(".feature-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="features-page">

      {/* =====================================
          01. HERO SECTION
      ===================================== */}

      <section className="features-hero-new">

        <div className="features-hero-new-bg">
          <div className="hero-circle hero-circle-one"></div>
          <div className="hero-circle hero-circle-two"></div>
          <div className="hero-grid-pattern"></div>
        </div>

        <div className="features-hero-new-inner">

          {/* LEFT CONTENT */}

          <div className="features-hero-new-content">

            <div className="features-new-tag feature-reveal">
              <span className="features-tag-dot"></span>
              BUILT FOR THE DIAMOND INDUSTRY
            </div>

            <h1 className="feature-reveal delay-1">
              Simplify Your
              <br />
              Diamond Business
              <br />
              <span>With One Platform.</span>
            </h1>

            <p className="features-new-description feature-reveal delay-2">
              Manage deals, brokerage, dealers, payments and daily
              finances through one centralized digital workspace
              designed for the diamond industry.
            </p>

            <div className="features-new-actions feature-reveal delay-3">

              <Link to="/demo" className="features-new-primary">
                Book a Demo
                <span>↗</span>
              </Link>

              <Link
                to="/how-it-works"
                className="features-new-secondary"
              >
                Discover the Platform
                <span>→</span>
              </Link>

            </div>

            <div className="features-new-bottom feature-reveal delay-3">

              <div className="features-bottom-item">
                <span>01</span>
                <p>Organize Deals</p>
              </div>

              <div className="features-bottom-item">
                <span>02</span>
                <p>Manage Finances</p>
              </div>

              <div className="features-bottom-item">
                <span>03</span>
                <p>Track Business</p>
              </div>

            </div>

          </div>

          {/* RIGHT DASHBOARD PREVIEW */}

          <div className="features-hero-new-visual feature-reveal delay-2">

            <div className="features-visual-heading">
              <span>YOUR BUSINESS WORKSPACE</span>
              <span className="visual-heading-mark">◇</span>
            </div>

            <div className="features-product-preview">

              {/* SIDEBAR */}

              <div className="preview-sidebar">

                <div className="preview-brand">
                  <span>◇</span>
                  <strong>Broker Streets</strong>
                </div>

                <div className="preview-nav-label">
                  WORKSPACE
                </div>

                <div className="preview-nav-item active">
                  <span>▦</span>
                  Dashboard
                </div>

                <div className="preview-nav-item">
                  <span>◇</span>
                  Deals
                </div>

                <div className="preview-nav-item">
                  <span>◎</span>
                  Dealers
                </div>

                <div className="preview-nav-item">
                  <span>⇄</span>
                  Payments
                </div>

                <div className="preview-nav-item">
                  <span>▤</span>
                  Bookkeeping
                </div>

                <div className="preview-nav-item">
                  <span>◷</span>
                  Daily Finance
                </div>

                <div className="preview-sidebar-bottom">
                  Business Management
                </div>

              </div>

              {/* MAIN DASHBOARD */}

              <div className="preview-main">

                <div className="preview-topbar">

                  <div>
                    <span className="preview-small-label">
                      WORKSPACE / OVERVIEW
                    </span>
                    <h3>Dashboard</h3>
                  </div>

                  <div className="preview-profile">
                    BS
                  </div>

                </div>

                {/* WELCOME */}

                <div className="preview-welcome">

                  <div>
                    <span>BUSINESS OVERVIEW</span>
                    <h4>Manage your business better.</h4>
                    <p>Your activities, organized in one place.</p>
                  </div>

                  <div className="preview-welcome-symbol">
                    ◇
                  </div>

                </div>

                {/* STATS */}

                <div className="preview-stats">

                  <div className="preview-stat-card">
                    <span>DEALS</span>
                    <strong>Management</strong>
                    <small>Buying & Selling</small>
                    <div className="preview-stat-icon">◇</div>
                  </div>

                  <div className="preview-stat-card">
                    <span>BROKERAGE</span>
                    <strong>Tracking</strong>
                    <small>Financial Records</small>
                    <div className="preview-stat-icon">↗</div>
                  </div>

                  <div className="preview-stat-card">
                    <span>PAYMENTS</span>
                    <strong>Overview</strong>
                    <small>Transactions</small>
                    <div className="preview-stat-icon">⇄</div>
                  </div>

                  <div className="preview-stat-card">
                    <span>FINANCES</span>
                    <strong>Daily Records</strong>
                    <small>Business Activity</small>
                    <div className="preview-stat-icon">◷</div>
                  </div>

                </div>

                {/* CHART */}

                <div className="preview-activity">

                  <div className="preview-activity-header">

                    <div>
                      <h4>Financial Overview</h4>
                      <span>Monthly performance</span>
                    </div>

                    <span className="preview-chart-badge">
                      +18.6%
                    </span>

                  </div>

                  <div className="preview-chart">

                    {[
                      { month: "Jan", height: "42%" },
                      { month: "Feb", height: "58%" },
                      { month: "Mar", height: "48%" },
                      { month: "Apr", height: "75%" },
                      { month: "May", height: "62%" },
                      { month: "Jun", height: "92%" },
                      { month: "Jul", height: "78%" },
                    ].map((item, index) => (

                      <div
                        className="preview-chart-column"
                        key={item.month}
                      >

                        <div className="preview-chart-track">

                          <div
                            className="preview-chart-bar"
                            style={{
                              height: item.height,
                              animationDelay: `${index * 0.12}s`,
                            }}
                          />

                        </div>

                        <span>{item.month}</span>

                      </div>

                    ))}

                  </div>

                </div>

              </div>

            </div>

            {/* FLOATING LABEL */}

            <div className="features-preview-floating">

              <span className="preview-floating-icon">✓</span>

              <div>
                <strong>One Centralized Workspace</strong>
                <small>Everything connected</small>
              </div>

            </div>

            <div className="features-preview-side-label">
              DESIGNED FOR DIAMOND BUSINESSES
            </div>

          </div>

        </div>

        <div className="features-new-footer">
          <span>BUILT FOR BUSINESS CLARITY</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>

      </section>


      {/* =====================================
          02. CORE FEATURES
      ===================================== */}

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
                  MODULE / {feature.number}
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


      {/* =====================================
          03. WHY BROKER STREETS
      ===================================== */}

      <section className="advantages-redesign-section">

        <div className="advantages-redesign-inner">

          {/* LEFT CONTENT */}

          <div className="advantages-redesign-heading feature-reveal">

            <span className="redesign-eyebrow">
            THE BROKER STREETS APPROACH
            </span>

            <h2>
              Make room for
              <br />
              <span>better business management.</span>
            </h2>

            <p>
              Move away from fragmented records and bring important
              business information into a more structured environment.
              Get better visibility into your business activities
              and financial information.
            </p>

            <Link
              to="/how-it-works"
              className="advantages-redesign-link"
            >
              Discover the workflow
              <span>↗</span>
            </Link>

          </div>

          {/* RIGHT ADVANTAGES */}

          <div className="advantages-redesign-list">

            {advantages.map((item, index) => (

              <div
                className="advantages-redesign-item feature-reveal"
                key={item.number}
                style={{ "--card-index": index }}
              >

                <span className="advantages-redesign-number">
                  {item.number}
                </span>

                <div className="advantages-redesign-icon">
                  {item.icon}
                </div>

                <div className="advantages-redesign-text">

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                </div>

                <span className="advantages-redesign-arrow">
                  ↗
                </span>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================
          04. FINAL CTA
      ===================================== */}

      <section className="features-cta-redesign">

        <div className="features-cta-redesign-shape"></div>

        <div className="features-cta-redesign-content feature-reveal">

          <span className="redesign-eyebrow">
          GET STARTED
          </span>

          <h2>
            Bring your business
            <br />
            <span>into one clear picture.</span>
          </h2>

          <p>
            Explore a more organized approach to managing your
            diamond business, transactions and financial activities.
            Bring everything together with Broker Streets.
          </p>

          <div className="features-cta-redesign-actions">

            <Link to="/demo">
              Book a Demo
              <span>↗</span>
            </Link>

            <span>
              BUILT FOR DIAMOND BUSINESSES
            </span>

          </div>

        </div>

        <div className="features-cta-redesign-bottom">

          <span>BROKER STREETS</span>

          <span>
            BUSINESS MANAGEMENT / DIAMOND INDUSTRY
          </span>

        </div>

      </section>

    </main>
  );
}

export default Features;

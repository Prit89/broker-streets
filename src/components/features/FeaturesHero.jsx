import React from "react";
import { Link } from "react-router-dom";
import "./FeaturesHero.css";

function FeaturesHero() {
  const chartData = [
    { month: "Jan", height: "42%" },
    { month: "Feb", height: "58%" },
    { month: "Mar", height: "48%" },
    { month: "Apr", height: "75%" },
    { month: "May", height: "62%" },
    { month: "Jun", height: "92%" },
    { month: "Jul", height: "78%" },
  ];

  return (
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

                  {chartData.map((item, index) => (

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
  );
}

export default FeaturesHero;
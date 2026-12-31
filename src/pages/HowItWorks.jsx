
import React from "react";
import { Link } from "react-router-dom";
import "./HowItWorks.css";

const workflow = [
  {
    number: "01",
    tag: "GET STARTED",
    title: "Set Up Your Business Workspace",
    description:
      "Bring your business information into one organised workspace. Start by setting up your business profile and maintaining your dealer information.",
    points: [
      "Organise your business details",
      "Add and manage dealer information",
      "Create a central place for business records",
    ],
    modules: ["Settings", "Dealers"],
    icon: "▦",
  },
  {
    number: "02",
    tag: "MANAGE TRANSACTIONS",
    title: "Create and Track Your Deals",
    description:
      "Keep your diamond business transactions organised. Record deal information, maintain transaction details and follow the progress of your business deals.",
    points: [
      "Record business deals",
      "Maintain transaction details",
      "Keep deal information organised",
    ],
    modules: ["Deals", "Dealers"],
    icon: "◇",
  },
  {
    number: "03",
    tag: "FINANCIAL CONTROL",
    title: "Manage Payments and Daily Finance",
    description:
      "Keep track of the financial side of your business. Manage payment information, monitor brokerage and maintain daily financial records.",
    points: [
      "Track payment information",
      "Manage brokerage records",
      "Maintain daily financial activity",
    ],
    modules: ["Payments", "Daily Finance", "Bookkeeping"],
    icon: "₹",
  },
  {
    number: "04",
    tag: "BUSINESS OVERVIEW",
    title: "Monitor and Understand Your Business",
    description:
      "Get a clearer view of your business activity through organised dashboards and reports. Review important information and make informed business decisions.",
    points: [
      "View business activity on the dashboard",
      "Review financial information",
      "Understand business performance through analytics",
    ],
    modules: ["Dashboard", "Analytics", "Bookkeeping"],
    icon: "↗",
  },
];

const HowItWorks = () => {
  return (
    <main className="bs-how">

      {/* HERO */}
      <section className="bs-how-hero">
        <div className="bs-how-container bs-how-hero-grid">
          <div className="bs-how-hero-content">
            <span className="bs-how-eyebrow">
              HOW BROKER STREETS WORKS
            </span>

            <h1>
              From everyday transactions to
              <span> organised business management.</span>
            </h1>

            <p>
              Broker Streets brings your diamond business activities
              together in one structured workspace. Manage deals,
              dealers, payments and financial records with greater clarity.
            </p>

            <div className="bs-how-hero-actions">
              <Link to="/demo" className="bs-how-primary-btn">
                Book a Demo <span>↗</span>
              </Link>

              <a href="#workflow" className="bs-how-secondary-link">
                Explore the process ↓
              </a>
            </div>

            <div className="bs-how-hero-note">
              <span>✓</span>
              Designed for diamond traders, brokers and retailers.
            </div>
          </div>

          {/* DASHBOARD PREVIEW */}
          <div className="bs-how-preview">
            <div className="bs-how-preview-top">
              <div>
                <span className="bs-preview-label">WORKSPACE OVERVIEW</span>
                <h3>Business at a glance</h3>
              </div>
              <span className="bs-preview-menu">•••</span>
            </div>

            <div className="bs-preview-welcome">
              <div>
                <span>YOUR BUSINESS WORKSPACE</span>
                <strong>Everything in one place.</strong>
              </div>
              <div className="bs-preview-logo">◇</div>
            </div>

            <div className="bs-preview-modules">
              <div className="bs-preview-module">
                <span className="bs-preview-module-icon">◇</span>
                <div>
                  <strong>Deals</strong>
                  <small>Transaction records</small>
                </div>
                <span className="bs-preview-arrow">↗</span>
              </div>

              <div className="bs-preview-module">
                <span className="bs-preview-module-icon">♙</span>
                <div>
                  <strong>Dealers</strong>
                  <small>Business contacts</small>
                </div>
                <span className="bs-preview-arrow">↗</span>
              </div>

              <div className="bs-preview-module">
                <span className="bs-preview-module-icon">₹</span>
                <div>
                  <strong>Payments</strong>
                  <small>Payment tracking</small>
                </div>
                <span className="bs-preview-arrow">↗</span>
              </div>

              <div className="bs-preview-module">
                <span className="bs-preview-module-icon">▥</span>
                <div>
                  <strong>Analytics</strong>
                  <small>Business insights</small>
                </div>
                <span className="bs-preview-arrow">↗</span>
              </div>
            </div>

            <div className="bs-preview-footer">
              <span className="bs-preview-footer-dot"></span>
              A more organised way to work
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bs-how-intro">
        <div className="bs-how-container bs-how-intro-inner">
          <div>
            <span className="bs-how-eyebrow">A SIMPLER WORKFLOW</span>
            <h2>
              One connected workspace.
              <span> Four clear steps.</span>
            </h2>
          </div>

          <p>
            Instead of managing information across spreadsheets,
            messages and physical records, Broker Streets provides
            dedicated sections to organise your everyday business
            activities.
          </p>
        </div>
      </section>

      {/* WORKFLOW */}
      <section className="bs-how-workflow" id="workflow">
        <div className="bs-how-container">
          <div className="bs-how-section-heading">
            <span className="bs-how-eyebrow">THE PROCESS</span>
            <h2>How it works, step by step.</h2>
            <p>
              Follow a structured process to manage your diamond
              business activities from one workspace.
            </p>
          </div>

          <div className="bs-how-steps">
            {workflow.map((step) => (
              <article className="bs-how-step" key={step.number}>
                <div className="bs-how-step-number">{step.number}</div>

                <div className="bs-how-step-content">
                  <span className="bs-how-step-tag">{step.tag}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>

                  <ul>
                    {step.points.map((point) => (
                      <li key={point}>
                        <span>✓</span>
                        {point}
                      </li>
                    ))}
                  </ul>

                  <div className="bs-how-step-modules">
                    <span>RELATED MODULES</span>
                    <div>
                      {step.modules.map((module) => (
                        <span className="bs-how-module-chip" key={module}>
                          {module}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bs-how-step-visual">
                  <div className="bs-how-visual-card">
                    <div className="bs-how-visual-top">
                      <span>{step.tag}</span>
                      <span className="bs-how-visual-number">
                        {step.number}
                      </span>
                    </div>
                    <div className="bs-how-visual-icon">
                      {step.icon}
                    </div>
                    <strong>{step.title}</strong>
                    <span className="bs-how-visual-line"></span>
                    <span className="bs-how-visual-line short"></span>
                    <div className="bs-how-visual-bottom">
                      <span>Broker Streets</span>
                      <span>◇</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PLATFORM MODULES */}
      <section className="bs-how-platform">
        <div className="bs-how-container">
          <div className="bs-how-section-heading">
            <span className="bs-how-eyebrow">YOUR BUSINESS TOOLS</span>
            <h2>Every important activity has its place.</h2>
            <p>
              Explore the dedicated modules that help keep your
              business information structured and accessible.
            </p>
          </div>

          <div className="bs-how-platform-grid">
            <div className="bs-how-platform-card">
              <span className="bs-platform-icon">◇</span>
              <h3>Deals</h3>
              <p>
                Organise diamond transactions and maintain deal records.
              </p>
            </div>

            <div className="bs-how-platform-card">
              <span className="bs-platform-icon">♙</span>
              <h3>Dealers</h3>
              <p>
                Keep dealer information and business contacts organised.
              </p>
            </div>

            <div className="bs-how-platform-card">
              <span className="bs-platform-icon">₹</span>
              <h3>Payments</h3>
              <p>
                Maintain payment details and monitor payment activity.
              </p>
            </div>

            <div className="bs-how-platform-card">
              <span className="bs-platform-icon">▤</span>
              <h3>Daily Finance</h3>
              <p>
                Keep a structured record of everyday financial activity.
              </p>
            </div>

            <div className="bs-how-platform-card">
              <span className="bs-platform-icon">▥</span>
              <h3>Analytics</h3>
              <p>
                Review business information through organised reports
                and insights.
              </p>
            </div>

            <div className="bs-how-platform-card">
              <span className="bs-platform-icon">▦</span>
              <h3>Bookkeeping</h3>
              <p>
                Keep financial records organised in one dedicated section.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bs-how-cta">
        <div className="bs-how-container bs-how-cta-inner">
          <div>
            <span className="bs-how-eyebrow">READY TO GET STARTED?</span>
            <h2>Bring more clarity to your diamond business.</h2>
            <p>
              Discover how Broker Streets can bring your business
              activities into one organised workspace.
            </p>
          </div>

          <Link to="/demo" className="bs-how-primary-btn">
            Book a Demo <span>↗</span>
          </Link>
        </div>
      </section>

    </main>
  );
};

export default HowItWorks;

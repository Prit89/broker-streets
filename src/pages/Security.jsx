
import React, { useState } from "react";
import "./Security.css";

const securityFeatures = [
  {
    icon: "🔐",
    number: "01",
    title: "Role-Based Access",
    description:
      "Control who can access different areas of your business platform with role-based permissions.",
    tag: "ACCESS CONTROL",
  },
  {
    icon: "🛡️",
    number: "02",
    title: "Data Encryption",
    description:
      "Data encryption helps protect business information from unauthorized access.",
    tag: "DATA PROTECTION",
  },
  {
    icon: "🗄️",
    number: "03",
    title: "Secure Database",
    description:
      "Your business information is managed through a secure database environment.",
    tag: "DATABASE SECURITY",
  },
];

const securitySteps = [
  {
    number: "01",
    title: "Controlled Access",
    description:
      "Role-based permissions help manage access according to user responsibilities.",
    icon: "👤",
  },
  {
    number: "02",
    title: "Protected Information",
    description:
      "Data encryption provides an additional layer of protection for business information.",
    icon: "🔒",
  },
  {
    number: "03",
    title: "Secure Data Management",
    description:
      "A secure database supports the management of important business information.",
    icon: "💾",
  },
];

const securityFaqs = [
  {
    question: "What is role-based access?",
    answer:
      "Role-based access allows permissions to be managed according to the responsibilities assigned to different users.",
  },
  {
    question: "Why is data encryption important?",
    answer:
      "Encryption helps protect information by making it unreadable without the appropriate decryption method.",
  },
  {
    question: "How is business information managed?",
    answer:
      "Broker Streets uses a secure database environment to manage business information.",
  },
  {
    question: "Can I contact the team about security?",
    answer:
      "Yes. You can contact the Broker Streets team to discuss security-related questions about the platform.",
  },
];

function Security() {
  const [activeFaq, setActiveFaq] = useState(0);

  return (
    <main className="security-page">

      {/* HERO SECTION */}

      <section className="security-hero">

        <div className="security-hero-bg"></div>

        <div className="security-hero-content">

          <div className="security-eyebrow">
            <span className="security-eyebrow-dot"></span>
            SECURITY & DATA PROTECTION
          </div>

          <h1>
            Your Business.
            <span> Your Data.</span>
            <span className="security-heading-blue">
              Our Priority.
            </span>
          </h1>

          <p>
            Protecting your business information with
            role-based access, data encryption and
            secure database management.
          </p>

          <div className="security-hero-actions">
            <a href="/demo" className="security-primary-btn">
              Explore Broker Streets <span>↗</span>
            </a>

            <a href="#security-features" className="security-text-link">
              Discover our security <span>↓</span>
            </a>
          </div>

          <div className="security-trust-note">
            <span>✓</span>
            Built with business information protection in mind.
          </div>

        </div>

        {/* ANIMATED SECURITY VISUAL */}

        <div className="security-visual">

          <div className="security-orbit security-orbit-one"></div>
          <div className="security-orbit security-orbit-two"></div>

          <div className="security-glow"></div>

          <div className="security-main-shield">
            <div className="security-shield-inner">
              <span>🛡️</span>
            </div>
          </div>

          <div className="security-float-card security-float-one">
            <span className="security-float-icon">🔐</span>
            <div>
              <strong>Access Control</strong>
              <small>Role-based permissions</small>
            </div>
            <span className="security-check">✓</span>
          </div>

          <div className="security-float-card security-float-two">
            <span className="security-float-icon">🔒</span>
            <div>
              <strong>Data Encryption</strong>
              <small>Information protection</small>
            </div>
            <span className="security-check">✓</span>
          </div>

          <div className="security-floating-dot dot-one"></div>
          <div className="security-floating-dot dot-two"></div>

        </div>
      </section>

      {/* SECURITY INTRO */}

      <section className="security-intro">

        <div className="security-intro-left">
          <span className="security-section-label">
            SECURITY THAT MATTERS
          </span>

          <h2>
            Confidence starts with
            <span> protecting what matters.</span>
          </h2>
        </div>

        <div className="security-intro-right">
          <p>
            Business information is important. Broker Streets
            incorporates security-focused features to help
            protect information and manage access responsibly.
          </p>
        </div>

      </section>

      {/* SECURITY FEATURES */}

      <section
        className="security-features-section"
        id="security-features"
      >

        <div className="security-section-heading">
          <span className="security-section-label">
            OUR SECURITY FOUNDATION
          </span>

          <h2>
            Three layers of
            <span> business protection.</span>
          </h2>

          <p>
            Explore the security features available in Broker Streets.
          </p>
        </div>

        <div className="security-feature-grid">

          {securityFeatures.map((feature) => (

            <article
              className="security-feature-card"
              key={feature.number}
            >

              <div className="security-card-top">
                <span className="security-card-number">
                  {feature.number}
                </span>

                <span className="security-card-arrow">↗</span>
              </div>

              <div className="security-feature-icon">
                {feature.icon}
              </div>

              <span className="security-feature-tag">
                {feature.tag}
              </span>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>

              <div className="security-card-line"></div>

            </article>

          ))}

        </div>

      </section>

      {/* HOW SECURITY WORKS */}

      <section className="security-process-section">

        <div className="security-process-heading">

          <span className="security-section-label">
            HOW IT WORKS
          </span>

          <h2>
            A thoughtful approach to
            <span> information security.</span>
          </h2>

          <p>
            Understand the security features that support
            your business information management.
          </p>

        </div>

        <div className="security-process-grid">

          {securitySteps.map((step) => (

            <article
              className="security-process-card"
              key={step.number}
            >

              <div className="security-process-top">
                <span>{step.number}</span>
                <div>{step.icon}</div>
              </div>

              <h3>{step.title}</h3>

              <p>{step.description}</p>

            </article>

          ))}

        </div>

      </section>

      {/* PRIVACY SECTION */}

      <section className="security-privacy-section">

        <div className="security-privacy-visual">

          <div className="privacy-circle privacy-circle-one"></div>
          <div className="privacy-circle privacy-circle-two"></div>

          <div className="privacy-center-icon">
            🔐
          </div>

          <div className="privacy-mini-card">
            <span>✓</span>
            Privacy-focused approach
          </div>

        </div>

        <div className="security-privacy-content">

          <span className="security-section-label">
            PRIVACY & TRUST
          </span>

          <h2>
            Your business information
            <span> deserves attention.</span>
          </h2>

          <p>
            We understand the importance of business information.
            Our platform incorporates role-based permissions,
            data encryption and secure database management
            as part of its security approach.
          </p>

          <div className="security-privacy-points">

            <div>
              <span>✓</span>
              Role-based permissions
            </div>

            <div>
              <span>✓</span>
              Data encryption
            </div>

            <div>
              <span>✓</span>
              Secure database
            </div>

          </div>

        </div>

      </section>

      {/* SECURITY FAQ */}

      <section className="security-faq-section">

        <div className="security-faq-heading">

          <span className="security-section-label">
            SECURITY HELP CENTER
          </span>

          <h2>
            Security questions?
            <span> We've got answers.</span>
          </h2>

          <p>
            Find answers to common questions about our security features.
          </p>

        </div>

        <div className="security-faq-list">

          {securityFaqs.map((faq, index) => (

            <article
              className={`security-faq-item ${
                activeFaq === index ? "active" : ""
              }`}
              key={faq.question}
            >

              <button
                className="security-faq-question"
                onClick={() =>
                  setActiveFaq(
                    activeFaq === index ? null : index
                  )
                }
                aria-expanded={activeFaq === index}
              >

                <span>{faq.question}</span>

                <span className="security-faq-icon">
                  {activeFaq === index ? "−" : "+"}
                </span>

              </button>

              <div
                className={`security-faq-answer ${
                  activeFaq === index ? "show" : ""
                }`}
              >
                <p>{faq.answer}</p>
              </div>

            </article>

          ))}

        </div>

      </section>

      {/* FINAL CTA */}

      <section className="security-cta">

        <div className="security-cta-content">

          <span>LET'S BUILD CONFIDENCE</span>

          <h2>
            Have questions about
            your business security?
          </h2>

          <p>
            Connect with the Broker Streets team to learn more
            about our security features.
          </p>

          <a href="/contact" className="security-cta-btn">
            Contact Our Team <span>↗</span>
          </a>

        </div>

        <div className="security-cta-decoration">
          🛡️
        </div>

      </section>

    </main>
  );
}

export default Security;

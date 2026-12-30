
import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import "./Industries.css";

const industries = [
  {
    number: "01",
    icon: "◇",
    title: "Diamond Traders",
    description:
      "Manage diamond buying and selling activities with a structured system for tracking deals, payments, brokerage and business transactions.",
    features: [
      "Buying and selling records",
      "Deal and payment tracking",
      "Transaction management",
    ],
    tag: "TRADE MANAGEMENT",
  },
  {
    number: "02",
    icon: "◈",
    title: "Diamond Brokers",
    description:
      "Keep brokerage operations organised by managing dealer relationships, recording commissions and monitoring every business deal.",
    features: [
      "Brokerage calculations",
      "Dealer management",
      "Commission tracking",
    ],
    tag: "BROKERAGE MANAGEMENT",
  },
  {
    number: "03",
    icon: "◇",
    title: "Diamond Retailers",
    description:
      "Maintain clear financial records and organise business transactions to support better day-to-day retail operations.",
    features: [
      "Financial record keeping",
      "Payment monitoring",
      "Business transaction history",
    ],
    tag: "RETAIL OPERATIONS",
  },
  {
    number: "04",
    icon: "✧",
    title: "Diamond Wholesalers",
    description:
      "Organise large-scale business dealings, maintain dealer records and keep track of financial activities in one workspace.",
    features: [
      "Dealer records",
      "Deal organisation",
      "Financial tracking",
    ],
    tag: "WHOLESALE OPERATIONS",
  },
  {
    number: "05",
    icon: "✦",
    title: "Diamond Manufacturers",
    description:
      "Bring greater organisation to business finances and maintain accessible records of transactions and business relationships.",
    features: [
      "Business records",
      "Payment management",
      "Financial overview",
    ],
    tag: "BUSINESS MANAGEMENT",
  },
  {
    number: "06",
    icon: "◈",
    title: "Diamond Importers & Exporters",
    description:
      "Keep business transactions, financial records and dealer information organised across your diamond trading activities.",
    features: [
      "Transaction records",
      "Dealer coordination",
      "Financial organisation",
    ],
    tag: "TRADE OPERATIONS",
  },
];

function Industries() {
  useEffect(() => {
    window.scrollTo(0, 0);

    const elements = document.querySelectorAll(".industry-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("industry-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="industries-page">

      {/* HERO SECTION */}
      <section className="industries-hero">
        <div className="industries-hero-shape shape-one"></div>
        <div className="industries-hero-shape shape-two"></div>

        <div className="industries-hero-content">
          <div className="industries-eyebrow">
            INDUSTRIES WE SERVE
          </div>

          <h1>
            Built for the
            <br />
            <span>Diamond Industry.</span>
          </h1>

          <p>
            Every diamond business has its own way of working.
            Broker Streets brings financial management, deal
            tracking and business records together in one
            organised digital workspace.
          </p>

          <div className="industries-hero-actions">
            <Link to="/contact" className="industries-primary-btn">
              Get in Touch <span>↗</span>
            </Link>

            <Link to="/features" className="industries-secondary-btn">
              Explore Features <span>→</span>
            </Link>
          </div>
        </div>

        <div className="industries-hero-bottom">
          <span>01 — OUR INDUSTRIES</span>
          <span>FINANCIAL MANAGEMENT FOR DIAMOND BUSINESSES</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="industries-intro">
        <div className="industries-intro-left industry-reveal">
          <span className="industries-label">ONE PLATFORM. MULTIPLE OPERATIONS.</span>

          <h2>
            Supporting every
            <br />
            <span>side of diamond trade.</span>
          </h2>
        </div>

        <div className="industries-intro-right industry-reveal">
          <p>
            From individual brokers to established diamond
            businesses, managing financial information requires
            accuracy, organisation and visibility.
          </p>

          <p>
            Broker Streets is designed to help diamond
            businesses move beyond scattered spreadsheets,
            conversations and physical accounting books
            towards a centralised digital workflow.
          </p>
        </div>
      </section>

      {/* INDUSTRY CARDS */}
      <section className="industries-list-section">
        <div className="industries-section-heading industry-reveal">
          <div>
            <span className="industries-label">WHO WE SUPPORT</span>
            <h2>
              Designed around
              <br />
              <span>your business.</span>
            </h2>
          </div>

          <p>
            Explore the different business segments that can
            benefit from a more organised approach to financial
            management.
          </p>
        </div>

        <div className="industries-grid">
          {industries.map((industry, index) => (
            <article
              className="industry-card industry-reveal"
              key={industry.number}
              style={{ "--card-index": index }}
            >
              <div className="industry-card-top">
                <span className="industry-number">
                  {industry.number}
                </span>

                <span className="industry-icon">
                  {industry.icon}
                </span>
              </div>

              <span className="industry-tag">{industry.tag}</span>

              <h3>{industry.title}</h3>

              <p>{industry.description}</p>

              <div className="industry-card-divider"></div>

              <ul>
                {industry.features.map((feature) => (
                  <li key={feature}>
                    <span>✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="industry-card-bottom">
                <span>BUILT FOR BETTER MANAGEMENT</span>
                <span className="industry-card-arrow">↗</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* BUSINESS CHALLENGES */}
      <section className="industries-challenges">
        <div className="industries-challenges-heading industry-reveal">
          <span className="industries-label">THE WAY FORWARD</span>
          <h2>
            Less scattered information.
            <br />
            <span>More organised business.</span>
          </h2>
          <p>
            Replace disconnected ways of managing financial
            activities with a more structured digital approach.
          </p>
        </div>

        <div className="industries-challenge-grid">
          <div className="industry-challenge-card industry-reveal">
            <span className="challenge-icon">01</span>
            <h3>Traditional Record Keeping</h3>
            <p>
              Business information spread across spreadsheets,
              notebooks and different records.
            </p>
          </div>

          <div className="industry-challenge-card industry-reveal">
            <span className="challenge-icon">02</span>
            <h3>Disconnected Communication</h3>
            <p>
              Deal updates and payment discussions scattered
              across multiple conversations.
            </p>
          </div>

          <div className="industry-challenge-card industry-reveal">
            <span className="challenge-icon">03</span>
            <h3>Limited Financial Visibility</h3>
            <p>
              Difficulty maintaining a clear overview of
              transactions, brokerage and outstanding payments.
            </p>
          </div>
        </div>

        <div className="industries-solution industry-reveal">
          <div className="solution-mark">◇</div>
          <div>
            <span>THE BROKER STREETS APPROACH</span>
            <h3>Bring your business records into one organised workspace.</h3>
          </div>
          <Link to="/features" className="solution-link">
            Discover the Platform <span>↗</span>
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="industries-cta">
        <div className="industries-cta-decoration"></div>

        <div className="industries-cta-content industry-reveal">
          <span className="industries-label">YOUR BUSINESS. BETTER ORGANISED.</span>

          <h2>
            Ready to bring clarity
            <br />
            to your diamond business?
          </h2>

          <p>
            Discover a more organised way to manage deals,
            dealers, payments and financial activities.
          </p>

          <Link to="/contact" className="industries-cta-btn">
            Let's Connect <span>↗</span>
          </Link>
        </div>
      </section>

    </main>
  );
}

export default Industries;

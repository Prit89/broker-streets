
import React from "react";
import { Link } from "react-router-dom";
import "./About.css";
import Footer from "../components/Footer";

function About() {
  const values = [
    {
      icon: "◈",
      title: "Clarity",
      description:
        "Providing clear visibility into business activities and financial records.",
    },
    {
      icon: "✓",
      title: "Trust",
      description:
        "Encouraging organised, transparent and dependable business management.",
    },
    {
      icon: "↗",
      title: "Simplicity",
      description:
        "Making everyday business operations easier and more organised.",
    },
    {
      icon: "◎",
      title: "Growth",
      description:
        "Supporting better business decisions through organised information.",
    },
  ];

  return (
    <main className="about-page">

      {/* HERO SECTION */}
      <section className="about-hero">
        <span className="about-tag">ABOUT BROKER STREETS</span>

        <h1>
          Bringing clarity to the
          <span> business of diamonds.</span>
        </h1>

        <p>
          A smarter approach to managing deals, finances and
          business relationships in the diamond industry.
        </p>

        <Link to="/features" className="about-button">
          Explore Our Platform →
        </Link>
      </section>

      {/* WHO WE ARE */}
      <section className="about-intro">
        <div className="about-intro-content">
          <span className="about-tag">WHO WE ARE</span>

          <h2>
            Designed around the way diamond businesses work.
          </h2>

          <p>
            Broker Streets is a specialised financial management
            platform designed for diamond traders, brokers and
            retailers.
          </p>

          <p>
            We bring essential business activities into one
            organised digital workspace, helping businesses
            move away from scattered spreadsheets, WhatsApp
            conversations and manual accounting records.
          </p>
        </div>

        <div className="about-intro-image">
          <img
            src="/images/Diamond.jpeg"
            alt="Diamond business"
          />
        </div>
      </section>

      {/* OUR PURPOSE */}
      <section className="about-purpose">
        <span className="about-tag">OUR PURPOSE</span>

        <h2>
          Making business management simpler,
          clearer and more organised.
        </h2>

        <p>
          Our focus is to bring deals, dealer information,
          payments and financial records together so business
          owners can manage their operations with greater
          confidence.
        </p>
      </section>

      {/* OUR VALUES */}
      <section className="about-values">
        <div className="about-section-heading">
          <span className="about-tag">WHAT WE BELIEVE IN</span>
          <h2>Our core values</h2>
          <p>
            The principles behind a better business management
            experience.
          </p>
        </div>

        <div className="values-grid">
          {values.map((value) => (
            <div className="value-card" key={value.title}>
              <div className="value-icon">{value.icon}</div>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* INDUSTRY FOCUS */}
      <section className="about-industry">
        <div>
          <span className="about-tag">OUR INDUSTRY</span>

          <h2>
            Built for the diamond industry.
          </h2>

          <p>
            From managing dealer relationships to tracking
            payments and understanding financial performance,
            Broker Streets brings important business operations
            together in one place.
          </p>

          <Link to="/industries" className="about-text-link">
            Discover who we serve →
          </Link>
        </div>

        <div className="industry-image">
          <img
            src="/images/diamond-trading.jpg"
            alt="Diamond trading business"
          />
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <h2>A clearer way to manage your business.</h2>

        <p>
          Bring your business operations together with
          Broker Streets.
        </p>

        <Link to="/demo">
          Book a Demo ↗
        </Link>
      </section>
      <Footer />   

    </main>
  );
}

export default About;

import React from "react";
import "./ContactHero.css";

const ContactHero = () => {
  return (
    <section className="bs-contact-hero">
      <div className="bs-contact-container">

        <h1>
          Let's start a
          <span> conversation.</span>
        </h1>

        <p>
          Have questions about Broker Streets? We are here to
          understand your business needs and help you discover
          a more organised way to manage your diamond business.
        </p>

        <div className="bs-contact-hero-links">
          <a href="#contact-details" className="bs-contact-btn">
            Get in Touch <span>↗</span>
          </a>
        </div>
      </div>

      <div className="bs-contact-hero-decoration">
        <div className="bs-contact-decoration-card">
          <span className="bs-decoration-icon">◇</span>

          <div>
            <strong>Broker Streets</strong>
            <p>Better business management.</p>
          </div>
        </div>

        <div className="bs-decoration-line"></div>
        <span className="bs-decoration-circle"></span>
      </div>
    </section>
  );
};

export default ContactHero;
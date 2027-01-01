
import React from "react";
import "./Contact.css";
import Footer from "../components/Footer";

const Contact = () => {
  return (
    <main className="bs-contact">

      {/* HERO SECTION */}
      <section className="bs-contact-hero">
        <div className="bs-contact-container">

          <span>
            CONTACT BROKER STREETS
          </span>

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

      {/* CONTACT DETAILS */}
      <section className="bs-contact-details" id="contact-details">
        <div className="bs-contact-container">

          <div className="bs-contact-section-heading">
            <span>
              WE'RE HERE TO HELP
            </span>

            <h2>
              Get in touch with our team.
            </h2>

            <p>
              Whether you want to explore our platform, discuss
              your requirements or learn more about our services,
              feel free to connect with us.
            </p>
          </div>

          <div className="bs-contact-info-grid">

            {/* EMAIL */}
            <div className="bs-contact-info-card">

              <div className="bs-info-icon">
                ✉
              </div>

              <span>EMAIL US</span>

              <h3>Send us an Email</h3>

              <p>
                For product information, support and general
                business enquiries, reach out to us.
              </p>

              <a href="mailto:info@brokerstreets.com">
                info@brokerstreets.com ↗
              </a>

            </div>

            {/* WHATSAPP */}
            <div className="bs-contact-info-card">

              <div className="bs-info-icon">
                ☏
              </div>

              <span>CHAT WITH US</span>

              <h3>WhatsApp</h3>

              <p>
                Have a quick question? Connect with our team
                directly through WhatsApp.
              </p>

              <a
                href="https://wa.me/919512722011"
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat on WhatsApp ↗
              </a>

            </div>

            {/* ADDRESS */}
            <div className="bs-contact-info-card">

              <div className="bs-info-icon">
                ⌖
              </div>

              <span>FIND US</span>

              <h3>Our Office</h3>

              <p>
                Visit our office to discuss your business
                requirements and learn more about Broker Streets.
              </p>

              <a
                href="https://maps.app.goo.gl/bfM26nnkDHdNK1Th8"
                target="_blank"
                rel="noopener noreferrer"
              >
                View on Google Maps ↗
              </a>

            </div>

          </div>
        </div>
      </section>

      {/* CLOSING SECTION */}
      <section className="bs-contact-bottom">
        <div className="bs-contact-container">

          <div>
            <span>
              BROKER STREETS
            </span>

            <h2>
              Better clarity starts with a conversation.
            </h2>

            <p>
              Let's make managing your diamond business
              simpler, smarter and more organised.
            </p>
          </div>

        </div>
      </section>

    </main>
  );
};

export default Contact;

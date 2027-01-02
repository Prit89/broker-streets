
import React from "react";
import "./HowPlatform.css";

const modules = [
  {
    icon: "◇",
    title: "Deals",
    description:
      "Organise diamond transactions and maintain deal records.",
  },
  {
    icon: "♙",
    title: "Dealers",
    description:
      "Keep dealer information and business contacts organised.",
  },
  {
    icon: "₹",
    title: "Payments",
    description:
      "Maintain payment details and monitor payment activity.",
  },
  {
    icon: "▤",
    title: "Daily Finance",
    description:
      "Keep a structured record of everyday financial activity.",
  },
  {
    icon: "▥",
    title: "Analytics",
    description:
      "Review business information through organised reports and insights.",
  },
  {
    icon: "▦",
    title: "Bookkeeping",
    description:
      "Keep financial records organised in one dedicated section.",
  },
];

const HowPlatform = () => {
  return (
    <section className="bs-how-platform">
      <div className="how-platform-decoration"></div>

      <div className="bs-how-container">
        <div className="bs-how-section-heading how-reveal">
          <span className="bs-how-eyebrow">YOUR BUSINESS TOOLS</span>
          <h2>Every important activity has its place.</h2>
          <p>
            Explore the dedicated modules that help keep your
            business information structured and accessible.
          </p>
        </div>

        <div className="bs-how-platform-grid">
          {modules.map((module, index) => (
            <article
              className="bs-how-platform-card how-reveal"
              key={module.title}
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <span className="bs-platform-icon">{module.icon}</span>
              <h3>{module.title}</h3>
              <p>{module.description}</p>
              <span className="bs-platform-card-line"></span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowPlatform;

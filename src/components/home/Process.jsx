
import React from "react";
import { Link } from "react-router-dom";
import "./Process.css";

const steps = [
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
];

function Process() {
  return (
    <section className="bs-process">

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
        {steps.map((step, index) => (
          <div
            className="bs-process-card"
            key={step.number}
            style={{ "--process-delay": `${index * 150}ms` }}
          >
            <span className="bs-process-number">
              {step.number}
            </span>

            <div className="bs-process-line" />

            <h3>{step.title}</h3>

            <p>{step.description}</p>
          </div>
        ))}
      </div>

      <div className="bs-process-action">
        <Link to="/how-it-works" className="bs-btn-secondary">
          Discover the Process <span>→</span>
        </Link>
      </div>

    </section>
  );
}

export default Process;

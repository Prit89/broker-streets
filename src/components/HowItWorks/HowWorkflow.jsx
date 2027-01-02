
import React from "react";
import "./HowWorkflow.css";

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

const HowWorkflow = () => {
  return (
    <section className="bs-how-workflow" id="workflow">
      <div className="bs-how-container">
        <div className="bs-how-section-heading how-reveal">
          <span className="bs-how-eyebrow">THE PROCESS</span>
          <h2>How it works, step by step.</h2>
          <p>
            Follow a structured process to manage your diamond
            business activities from one workspace.
          </p>
        </div>

        <div className="bs-how-steps">
          {workflow.map((step, index) => (
            <article
              className="bs-how-step how-reveal"
              key={step.number}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="bs-how-step-number">
                {step.number}
              </div>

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
                      <span
                        className="bs-how-module-chip"
                        key={module}
                      >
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
  );
};

export default HowWorkflow;

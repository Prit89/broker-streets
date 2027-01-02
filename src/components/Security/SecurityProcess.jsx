import React from "react";
import "./SecurityProcess.css";

const securitySteps = [
  {
    number: "01",
    title: "Controlled Access",
    description: "Role-based permissions help manage platform access according to each user's responsibilities.",
    icon: "👤",
  },
  {
    number: "02",
    title: "Protected Information",
    description: "Data encryption adds a layer of protection to business information.",
    icon: "🔒",
  },
  {
    number: "03",
    title: "Secure Data Management",
    description: "A secure database environment supports the management of important business information.",
    icon: "💾",
  },
];

function SecurityProcess() {
  return (
    <section className="security-process-section">
      <div className="security-process-heading">
        <span className="security-section-label">HOW IT WORKS</span>
        <h2>A thoughtful approach to <span>information security.</span></h2>
      </div>

      <div className="security-process-grid">
        {securitySteps.map((step, index) => (
          <article className="security-process-card" key={step.number} style={{ "--step-index": index }}>
            <div className="security-process-top">
              <span>{step.number}</span>
              <div>{step.icon}</div>
            </div>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
            <div className="security-process-bottom"><span /></div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default SecurityProcess;

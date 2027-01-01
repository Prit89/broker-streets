
import React from "react";
import { Link } from "react-router-dom";
import "./Introduction.css";

const problems = [
  {
    number: "01",
    title: "Scattered Information",
    description: "Business details spread across multiple platforms.",
  },
  {
    number: "02",
    title: "Manual Record Keeping",
    description: "Traditional methods make information management harder.",
  },
  {
    number: "03",
    title: "Limited Visibility",
    description: "Keeping track of transactions and payments becomes difficult.",
  },
];

function Introduction() {
  return (
    <section className="bs-intro bs-reveal">

      <div className="bs-intro-label">
        <span className="bs-eyebrow">THE NEED FOR CHANGE</span>
      </div>

      <div className="bs-intro-grid">
        <h2>
          Business management
          <br />
          shouldn't be
          <br />
          <span>complicated.</span>
        </h2>

        <div>
          <p>
            Diamond businesses handle multiple deals,
            dealers, payments and financial activities
            every day.
          </p>

          <p>
            Managing these through scattered spreadsheets,
            WhatsApp conversations and physical records
            can make information difficult to organize
            and monitor.
          </p>

          <p className="bs-intro-highlight">
            Broker Streets brings these activities
            together in one organized digital workspace.
          </p>

          <Link to="/about" className="bs-text-link">
            Discover Broker Streets ↗
          </Link>
        </div>
      </div>

      <div className="bs-problem-grid">
        {problems.map((item) => (
          <div className="bs-problem-card" key={item.number}>
            <span>{item.number}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>

    </section>
  );
}

export default Introduction;

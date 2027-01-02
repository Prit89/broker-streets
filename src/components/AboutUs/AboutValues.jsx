
import React from "react";
import "./AboutValues.css";

function AboutValues() {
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
    <section className="about-values">
      <div className="about-section-heading">
        <span className="about-tag">WHAT WE BELIEVE IN</span>

        <h2>Our core values</h2>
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
  );
}

export default AboutValues;

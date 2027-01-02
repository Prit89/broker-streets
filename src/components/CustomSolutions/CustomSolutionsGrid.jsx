
import React from "react";
import "./CustomSolutionsGrid.css";

const solutions = [
  {
    number: "01",
    icon: "◇",
    title: "Tailored Business Solutions",
    text: "Explore solutions designed around the unique requirements, goals and working style of your diamond business.",
    tag: "PERSONALIZED APPROACH"
  },
  {
    number: "02",
    icon: "⌘",
    title: "Flexible Features",
    text: "Discover flexible features that can support your business workflow and make daily operations more organized.",
    tag: "FLEXIBLE WORKFLOW"
  },
  {
    number: "03",
    icon: "↗",
    title: "Dedicated Support",
    text: "Connect with our team to discuss your requirements and understand the right solution for your business.",
    tag: "HERE TO HELP"
  }
];

function CustomSolutionsGrid() {
  return (
    <section className="custom-solutions">

      <div className="custom-section-heading">

        <h2>
          The right approach
          <span> starts with understanding.</span>
        </h2>

        <p>
          Explore ways we can understand your business and
          help identify a solution that fits your needs.
        </p>

      </div>

      <div className="custom-grid">

        {solutions.map((item, index) => (
          <article
            className="custom-card"
            key={item.number}
            style={{ "--card-index": index }}
          >

            <div className="custom-card-top">
              <div className="custom-icon">{item.icon}</div>
              <span className="custom-card-number">
                {item.number}
              </span>
            </div>

            <div className="custom-card-content">
              <span className="custom-card-tag">
                {item.tag}
              </span>

              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>

            <a href="/contact" className="custom-card-link">
              Explore with us <span>↗</span>
            </a>

          </article>
        ))}

      </div>

    </section>
  );
}

export default CustomSolutionsGrid;

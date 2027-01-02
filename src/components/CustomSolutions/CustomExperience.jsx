
import React from "react";
import "./CustomExperience.css";

const CustomExperience = () => {
  const points = [
    {
      number: "01",
      title: "Listen",
      description:
        "We take time to understand your business, challenges, and expectations.",
    },
    {
      number: "02",
      title: "Understand",
      description:
        "We explore your requirements to identify what matters most to your business.",
    },
    {
      number: "03",
      title: "Explore",
      description:
        "We help you discover practical solutions that support your business goals.",
    },
  ];

  return (
    <section className="custom-experience">
      <div className="custom-experience-container">
        <div className="custom-experience-heading">
          <span className="custom-experience-eyebrow">
            THE CUSTOMER EXPERIENCE
          </span>

          <h2>
            Your business goals.
            <span> Our starting point.</span>
          </h2>

          <p>
            Every business has its own way of working. We focus on understanding
            your needs and exploring solutions that make sense for your
            business.
          </p>
        </div>

        <div className="custom-experience-content">
          <div className="custom-experience-intro">
            <span className="custom-experience-small-label">
              OUR APPROACH
            </span>

            <h3>
              Listen.
              <br />
              Understand.
              <br />
              Explore.
            </h3>

            <p>
              A thoughtful approach to finding solutions that align with the
              way your business operates.
            </p>

            <div className="custom-experience-decoration">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>

          <div className="custom-experience-points">
            {points.map((point) => (
              <div className="custom-experience-point" key={point.number}>
                <span className="custom-experience-number">
                  {point.number}
                </span>

                <div className="custom-experience-point-text">
                  <h4>{point.title}</h4>
                  <p>{point.description}</p>
                </div>

                <span className="custom-experience-arrow">↗</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomExperience;

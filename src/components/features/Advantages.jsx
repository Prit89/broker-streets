import React from "react";
import { Link } from "react-router-dom";
import "./Advantages.css";

const advantages = [
  {
    number: "01",
    title: "Less Manual Work",
    description:
      "Reduce dependence on spreadsheets, physical books and scattered conversations.",
    icon: "↗",
  },
  {
    number: "02",
    title: "Centralized Information",
    description:
      "Bring deals, dealers, brokerage and payment information into one workspace.",
    icon: "◎",
  },
  {
    number: "03",
    title: "Better Financial Clarity",
    description:
      "Maintain organized records to understand your business financial position.",
    icon: "◇",
  },
  {
    number: "04",
    title: "Structured Business Records",
    description:
      "Keep essential business information accessible and easier to manage.",
    icon: "▤",
  },
];

function Advantages() {
  return (
    <section className="advantages-redesign-section">

      <div className="advantages-redesign-inner">

        {/* LEFT CONTENT */}

        <div className="advantages-redesign-heading feature-reveal">

          <span className="redesign-eyebrow">
            THE BROKER STREETS APPROACH
          </span>

          <h2>
            Make room for
            <br />
            <span>better business management.</span>
          </h2>

          <p>
            Move away from fragmented records and bring important
            business information into a more structured environment.
            Get better visibility into your business activities
            and financial information.
          </p>

          <Link
            to="/how-it-works"
            className="advantages-redesign-link"
          >
            Discover the workflow
            <span>↗</span>
          </Link>

        </div>

        {/* RIGHT ADVANTAGES */}

        <div className="advantages-redesign-list">

          {advantages.map((item, index) => (

            <div
              className="advantages-redesign-item feature-reveal"
              key={item.number}
              style={{ "--card-index": index }}
            >

              <span className="advantages-redesign-number">
                {item.number}
              </span>

              <div className="advantages-redesign-icon">
                {item.icon}
              </div>

              <div className="advantages-redesign-text">

                <h3>{item.title}</h3>

                <p>{item.description}</p>

              </div>

              <span className="advantages-redesign-arrow">
                ↗
              </span>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Advantages;
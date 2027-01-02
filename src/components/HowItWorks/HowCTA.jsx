
import React from "react";
import { Link } from "react-router-dom";
import "./HowCTA.css";

const HowCTA = () => {
  return (
    <section className="bs-how-cta">
      <div className="how-cta-circle how-cta-circle-one"></div>
      <div className="how-cta-circle how-cta-circle-two"></div>

      <div className="bs-how-container bs-how-cta-inner how-reveal">
        <div>
          <span className="bs-how-eyebrow">
            READY TO GET STARTED?
          </span>

          <h2>
            Bring more clarity to your diamond business.
          </h2>

          <p>
            Discover how Broker Streets can bring your business
            activities into one organised workspace.
          </p>
        </div>

        <Link to="/demo" className="bs-how-primary-btn">
          Book a Demo <span>↗</span>
        </Link>
      </div>
    </section>
  );
};

export default HowCTA;

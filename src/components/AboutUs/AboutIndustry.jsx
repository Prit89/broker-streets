
import React from "react";
import { Link } from "react-router-dom";
import "./AboutIndustry.css";

function AboutIndustry() {
  return (
    <section className="about-industry">
      <div>
        <span className="about-tag">OUR INDUSTRY</span>

        <h2>Built for the diamond industry.</h2>

        <p>
          From managing dealer relationships to tracking
          payments and understanding financial performance,
          Broker Streets brings important business operations
          together in one place.
        </p>

        <Link to="/industries" className="about-text-link">
          Discover who we serve →
        </Link>
      </div>

      <div className="industry-image">
        <img
          src="/images/diamond-trading.jpg"
          alt="Diamond trading business"
        />
      </div>
    </section>
  );
}

export default AboutIndustry;

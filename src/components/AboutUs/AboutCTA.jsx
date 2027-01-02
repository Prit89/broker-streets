
import React from "react";
import { Link } from "react-router-dom";
import "./AboutCTA.css";

function AboutCTA() {
  return (
    <section className="about-cta">
      <h2>A clearer way to manage your business.</h2>

      <p>
        Bring your business operations together with
        Broker Streets.
      </p>

      <Link to="/demo">
        Book a Demo ↗
      </Link>
    </section>
  );
}

export default AboutCTA;

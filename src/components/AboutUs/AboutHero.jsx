
import React from "react";
import { Link } from "react-router-dom";
import "./AboutHero.css";

function AboutHero() {
  return (
    <section className="about-hero">
      <span className="about-tag">ABOUT BROKER STREETS</span>

      <h1>
        Bringing clarity to the
        <span> business of diamonds.</span>
      </h1>

      <p>
        A smarter approach to managing deals, finances and
        business relationships in the diamond industry.
      </p>

      <Link to="/features" className="about-button">
        Explore Our Platform →
      </Link>
    </section>
  );
}

export default AboutHero;

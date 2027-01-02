
import React from "react";
import "./AboutIntro.css";

function AboutIntro() {
  return (
    <section className="about-intro">
      <div className="about-intro-content">
        <span className="about-tag">WHO WE ARE</span>

        <h2>
          Designed around the way diamond businesses work.
        </h2>

        <p>
          Broker Streets is a specialised financial management
          platform designed for diamond traders, brokers and
          retailers.
        </p>

        <p>
          We bring essential business activities into one
          organised digital workspace, helping businesses
          move away from scattered spreadsheets, WhatsApp
          conversations and manual accounting records.
        </p>
      </div>

      <div className="about-intro-image">
        <img
          src="/images/Diamond.jpeg"
          alt="Diamond business"
        />
      </div>
    </section>
  );
}

export default AboutIntro;

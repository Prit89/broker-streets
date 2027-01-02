
import React from "react";
import "./IndustriesIntro.css";

function IndustriesIntro() {
  return (
    <section className="industries-intro">

      <div className="industries-intro-left industry-reveal">
        <span className="industries-label">
          ONE PLATFORM. MULTIPLE OPERATIONS.
        </span>

        <h2>
          Supporting every
          <br />
          <span>side of diamond trade.</span>
        </h2>
      </div>

      <div className="industries-intro-right industry-reveal">
        <p>
          From individual brokers to established diamond
          businesses, managing financial information requires
          accuracy, organisation and visibility.
        </p>

        <p>
          Broker Streets is designed to help diamond
          businesses move beyond scattered spreadsheets,
          conversations and physical accounting books
          towards a centralised digital workflow.
        </p>
      </div>

    </section>
  );
}

export default IndustriesIntro;

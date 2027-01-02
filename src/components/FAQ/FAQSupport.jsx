import React from "react";
import { Link } from "react-router-dom";
import "./FAQSupport.css";

function FAQSupport() {
  return (
    <section className="faq-support">

      <p>NEED MORE INFORMATION?</p>

      <h2>We're here to help.</h2>

      <Link to="/contact" className="faq-support-link">
        Contact Our Team ↗
      </Link>

    </section>
  );
}

export default FAQSupport;
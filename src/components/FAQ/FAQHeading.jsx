import React from "react";
import "./FAQHeading.css";

function FAQHeading({ title }) {
  return (
    <section className="faq-heading" key={title}>
      <h1>{title}</h1>
    </section>
  );
}

export default FAQHeading;
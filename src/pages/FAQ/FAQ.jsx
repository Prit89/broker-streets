import React, { useState } from "react";
import "./FAQ.css";

const questions = [
  {
    q: "What is Broker Streets?",
    a: "Broker Streets is a business platform designed to support diamond traders and related businesses with organized business management."
  },
  {
    q: "Who can use Broker Streets?",
    a: "Diamond traders, brokers and businesses looking for a better way to manage their operations can explore Broker Streets."
  },
  {
    q: "How can I book a demo?",
    a: "Visit our Book a Demo page and submit your details. Our team can help you understand the platform."
  },
  {
    q: "Is my business information protected?",
    a: "We prioritize responsible data handling, privacy-focused practices and secure business information management."
  },
  {
    q: "Can I get a customized solution?",
    a: "Yes. You can contact our team to discuss your business requirements and explore suitable solutions."
  },
  {
    q: "How can I contact the support team?",
    a: "Use the Contact page to send your query. Our team will guide you with the next steps."
  }
];

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <main className="faq-page">
      <section className="faq-hero">
        <span className="faq-label">WE ARE HERE TO HELP</span>
        <h1>Questions? We've got <span>answers.</span></h1>
        <p>
          Find helpful information about Broker Streets,
          our platform and how we support your business.
        </p>
        <a href="/contact" className="faq-help-btn">Talk to our team ↗</a>
        <div className="faq-decoration">?</div>
      </section>

      <section className="faq-content">
        <div className="faq-intro">
          <span>HELP CENTER</span>
          <h2>Frequently asked questions</h2>
          <p>Quick answers to help you move forward with confidence.</p>
        </div>

        <div className="faq-list">
          {questions.map((item, index) => (
            <article
              className={`faq-item ${activeIndex === index ? "active" : ""}`}
              key={item.q}
            >
              <button
                className="faq-question"
                aria-expanded={activeIndex === index}
                onClick={() =>
                  setActiveIndex(activeIndex === index ? null : index)
                }
              >
                <span className="faq-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="faq-question-text">{item.q}</span>
                <span className="faq-toggle">
                  {activeIndex === index ? "−" : "+"}
                </span>
              </button>

              <div className={`faq-answer ${activeIndex === index ? "show" : ""}`}>
                <p>{item.a}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="faq-bottom">
        <div>
          <span>STILL NEED HELP?</span>
          <h2>Let's make things simple.</h2>
          <p>Our team is ready to help you find the right answers.</p>
        </div>
        <a href="/contact">Contact Support ↗</a>
      </section>
    </main>
  );
}

export default FAQ;
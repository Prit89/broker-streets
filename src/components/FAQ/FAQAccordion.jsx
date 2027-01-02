import React from "react";
import "./FAQAccordion.css";

function FAQAccordion({
  questions,
  activeQuestion,
  setActiveQuestion,
}) {
  return (
    <section className="faq-accordion-section">

      <div className="faq-accordion-list">

        {questions.map((item, index) => (
          <article
            className={`faq-accordion-item ${
              activeQuestion === index ? "active" : ""
            }`}
            key={item.q}
            style={{ "--faq-index": index }}
          >

            <button
              className="faq-accordion-question"
              aria-expanded={activeQuestion === index}
              onClick={() =>
                setActiveQuestion(
                  activeQuestion === index ? null : index
                )
              }
            >

              <span>{item.q}</span>

              <span className="faq-accordion-icon">
                {activeQuestion === index ? "−" : "+"}
              </span>

            </button>

            <div
              className={`faq-accordion-answer ${
                activeQuestion === index ? "show" : ""
              }`}
            >
              <p>{item.a}</p>
            </div>

          </article>
        ))}

      </div>

    </section>
  );
}

export default FAQAccordion;
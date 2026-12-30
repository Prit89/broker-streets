
import React, { useState } from "react";
import "./FAQ.css";

const faqs = [
  {
    question: "What is Broker Streets?",
    answer:
      "Broker Streets is a business management platform designed for the diamond industry. It helps diamond traders, brokers and retailers manage deals, dealers, payments, bookkeeping and daily financial activities in one organised workspace.",
  },
  {
    question: "Who can use Broker Streets?",
    answer:
      "Broker Streets is designed for diamond traders, diamond brokers, wholesalers, retailers and other businesses involved in the diamond industry.",
  },
  {
    question: "What features does Broker Streets offer?",
    answer:
      "The platform includes deal management, dealer management, brokerage tracking, payment management, bookkeeping, daily finance management, analytics and business reporting.",
  },
  {
    question: "Can I manage my buying and selling deals?",
    answer:
      "Yes. You can organise your diamond buying and selling transactions, maintain deal records and keep important transaction information accessible in one place.",
  },
  {
    question: "Can I track payments and financial records?",
    answer:
      "Yes. Broker Streets helps you organise payment information, monitor financial transactions, maintain bookkeeping records and get a clearer overview of your business finances.",
  },
  {
    question: "Is my business information secure?",
    answer:
      "Broker Streets is designed to keep business information organised and accessible through a structured digital workspace. Contact our team to learn more about the security measures and data protection practices available on the platform.",
  },
];

function PricingFAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="pricing-faq-section">

      <div className="pricing-faq-heading">
        <span>GOT QUESTIONS?</span>

        <h2>
          Frequently asked
          <br />
          <span>questions.</span>
        </h2>

        <p>
          Everything you need to know about
          the Broker Streets platform.
        </p>
      </div>

      <div className="pricing-faq-list">

        {faqs.map((faq, index) => (
          <div
            className={`pricing-faq-item ${
              activeIndex === index ? "faq-active" : ""
            }`}
            key={index}
          >

            <button
              className="pricing-faq-question"
              onClick={() => toggleFAQ(index)}
              aria-expanded={activeIndex === index}
            >
              <span className="faq-number">
                0{index + 1}
              </span>

              <span className="faq-question-text">
                {faq.question}
              </span>

              <span className="faq-toggle">
                {activeIndex === index ? "−" : "+"}
              </span>
            </button>

            <div className="pricing-faq-answer">
              <p>{faq.answer}</p>
            </div>

          </div>
        ))}

      </div>

      <div className="pricing-faq-bottom">
        <p>Still have questions about our platform?</p>

        <a href="/contact">
          Contact our team <span>↗</span>
        </a>
      </div>

    </section>
  );
}

export default PricingFAQ;

import React, { useState } from "react";
import "./SecurityFAQ.css";

const securityFaqs = [
  {
    question: "What is role-based access?",
    answer: "Role-based access allows permissions to be managed according to the responsibilities assigned to different users.",
  },
  {
    question: "Why is data encryption important?",
    answer: "Encryption helps protect information by making it unreadable without the appropriate decryption method.",
  },
  {
    question: "How is business information managed?",
    answer: "Broker Streets uses a secure database environment to manage business information.",
  },
  {
    question: "Can I contact the team about security?",
    answer: "Yes. You can contact the Broker Streets team to discuss security-related questions about the platform.",
  },
];

function SecurityFAQ() {
  const [activeFaq, setActiveFaq] = useState(null);

  const toggleFaq = (index) => {
    setActiveFaq((current) => (current === index ? null : index));
  };

  return (
    <section className="security-faq-section">
      <div className="security-faq-heading">
        <span className="security-section-label">SECURITY HELP CENTER</span>
        <h2>Security questions? <span>We've got answers.</span></h2>
        <p>Find answers to common questions about our security features.</p>
      </div>

      <div className="security-faq-list">
        {securityFaqs.map((faq, index) => {
          const isActive = activeFaq === index;
          const answerId = `security-faq-answer-${index}`;

          return (
            <article className={`security-faq-item ${isActive ? "active" : ""}`} key={faq.question}>
              <button
                type="button"
                className="security-faq-question"
                onClick={() => toggleFaq(index)}
                aria-expanded={isActive}
                aria-controls={answerId}
              >
                <span>{faq.question}</span>
                <span className="security-faq-icon" aria-hidden="true">{isActive ? "−" : "+"}</span>
              </button>
              <div
                id={answerId}
                className={`security-faq-answer ${isActive ? "show" : ""}`}
                aria-hidden={!isActive}
              >
                <p>{faq.answer}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default SecurityFAQ;

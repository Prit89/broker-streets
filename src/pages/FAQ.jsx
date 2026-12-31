
import React, { useMemo, useState } from "react";
import "./FAQ.css";

const faqCategories = [
  "All Questions",
  "Payment",
  "Refund Policy",
  "Terms & Conditions",
  "Privacy Policy",
  "Security Policy",
];

const faqData = [
  // PAYMENT
  {
    category: "Payment",
    number: "01",
    question: "What payment methods are accepted?",
    answer:
      "Available payment methods depend on the services and payment arrangements offered by Broker Streets. Please contact our team to confirm the currently supported options before making a payment.",
  },
  {
    category: "Payment",
    number: "02",
    question: "How can I confirm my payment?",
    answer:
      "If you have completed a payment and need confirmation, please contact our team with your transaction reference or relevant payment details. Do not share your password or sensitive banking credentials.",
  },
  {
    category: "Payment",
    number: "03",
    question: "What should I do if my payment fails?",
    answer:
      "First, check the payment status with your bank or payment provider. If the amount has been debited but the payment is not confirmed, contact our team with the transaction reference so we can help you understand the next steps.",
  },

  // REFUND POLICY
  {
    category: "Refund Policy",
    number: "04",
    question: "How can I request a refund?",
    answer:
      "To enquire about a refund, contact the Broker Streets team and provide your payment reference along with the reason for your request. Refund eligibility will be reviewed according to the applicable refund terms.",
  },
  {
    category: "Refund Policy",
    number: "05",
    question: "How long does a refund take?",
    answer:
      "Refund processing time may depend on the applicable refund terms and the payment provider. Please contact our team for information about your particular request. We do not promise a fixed refund timeline here.",
  },
  {
    category: "Refund Policy",
    number: "06",
    question: "Are all payments refundable?",
    answer:
      "Refund eligibility may depend on the service purchased and the applicable refund terms. Please review the official Refund Policy or contact our team before making a purchase.",
  },

  // TERMS & CONDITIONS
  {
    category: "Terms & Conditions",
    number: "07",
    question: "What are the Terms & Conditions?",
    answer:
      "The Terms & Conditions explain the rules, responsibilities and applicable conditions for using Broker Streets. Please review the official terms before accessing or using the platform.",
  },
  {
    category: "Terms & Conditions",
    number: "08",
    question: "What are my responsibilities as a user?",
    answer:
      "Users should provide accurate information, keep their login credentials private and use the platform responsibly. Additional responsibilities are described in the applicable Terms & Conditions.",
  },
  {
    category: "Terms & Conditions",
    number: "09",
    question: "Can the platform terms change?",
    answer:
      "The applicable Terms & Conditions may be updated when required. Please refer to the official version published by Broker Streets for the current terms.",
  },

  // PRIVACY POLICY
  {
    category: "Privacy Policy",
    number: "10",
    question: "What is covered in the Privacy Policy?",
    answer:
      "The Privacy Policy explains how information is collected, used, managed and handled when you interact with Broker Streets. Please refer to the official Privacy Policy for complete details.",
  },
  {
    category: "Privacy Policy",
    number: "11",
    question: "How can I ask about my personal information?",
    answer:
      "If you have a question about information associated with your account or your privacy, contact our team through the Contact page. We can guide you through the appropriate process.",
  },
  {
    category: "Privacy Policy",
    number: "12",
    question: "Is my information shared with others?",
    answer:
      "Information handling and any applicable sharing practices are explained in the official Privacy Policy. Please review that policy for accurate details about how information is managed.",
  },

  // SECURITY POLICY
  {
    category: "Security Policy",
    number: "13",
    question: "How does Broker Streets approach data security?",
    answer:
      "Broker Streets focuses on role-based access, data encryption and secure database management to support the protection and management of business information.",
  },
  {
    category: "Security Policy",
    number: "14",
    question: "What is role-based access?",
    answer:
      "Role-based access means permissions can be assigned according to a user's role, helping control access to different areas of the business platform.",
  },
  {
    category: "Security Policy",
    number: "15",
    question: "Why is data encryption important?",
    answer:
      "Encryption helps protect information by making it unreadable to unauthorized parties. It is one of the security measures used to support information protection.",
  },
];

function FAQ() {
  const [activeCategory, setActiveCategory] = useState("All Questions");
  const [activeIndex, setActiveIndex] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredFaqs = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    return faqData.filter((item) => {
      const matchesCategory =
        activeCategory === "All Questions" ||
        item.category === activeCategory;

      const matchesSearch =
        !search ||
        item.question.toLowerCase().includes(search) ||
        item.answer.toLowerCase().includes(search) ||
        item.category.toLowerCase().includes(search);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchTerm]);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setActiveIndex(0);
  };

  const handleSearch = (value) => {
    setSearchTerm(value);
    setActiveIndex(0);
  };

  return (
    <main className="faq-page">

      {/* HERO SECTION */}

      <section className="faq-hero">
        <div className="faq-hero-inner">
          <span className="faq-eyebrow">
            <span className="faq-eyebrow-dot"></span>
            BROKER STREETS HELP CENTER
          </span>

          <h1>
            Everything you need
            <br />
            to know. <span>All in one place.</span>
          </h1>

          <p>
            Find clear information about payments, refunds,
            platform terms, privacy and security.
            We're here to help you move forward with confidence.
          </p>

          <a href="/contact" className="faq-hero-btn">
            Talk to our team <span>↗</span>
          </a>
        </div>

        <div className="faq-hero-decoration">
          <div className="faq-hero-circle circle-one"></div>
          <div className="faq-hero-circle circle-two"></div>
          <div className="faq-hero-circle circle-three"></div>
          <span>?</span>
        </div>

        <div className="faq-hero-bottom">
          <span>HELP WHEN YOU NEED IT</span>
          <span>01 — 05</span>
        </div>
      </section>

      {/* FAQ CONTENT */}

      <section className="faq-content">

        <div className="faq-heading">
          <span className="faq-section-label">FREQUENTLY ASKED QUESTIONS</span>

          <h2>
            Find the answers
            <span> you're looking for.</span>
          </h2>

          <p>
            Browse by topic or search for a specific question.
          </p>
        </div>

        {/* SEARCH */}

        <div className="faq-search-wrapper">
          <span className="faq-search-icon">⌕</span>

          <input
            type="text"
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search your question..."
            aria-label="Search frequently asked questions"
          />

          {searchTerm && (
            <button
              type="button"
              className="faq-clear-search"
              onClick={() => handleSearch("")}
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </div>

        {/* CATEGORY FILTER */}

        <div className="faq-category-wrapper">
          <span className="faq-category-title">EXPLORE BY TOPIC</span>

          <div className="faq-category-list">
            {faqCategories.map((category) => (
              <button
                type="button"
                key={category}
                className={`faq-category-btn ${
                  activeCategory === category ? "selected" : ""
                }`}
                onClick={() => handleCategoryChange(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* QUESTIONS */}

        <div className="faq-results-heading">
          <h3>
            {activeCategory === "All Questions"
              ? "All questions"
              : activeCategory}
          </h3>

          <span>
            {filteredFaqs.length}{" "}
            {filteredFaqs.length === 1 ? "QUESTION" : "QUESTIONS"}
          </span>
        </div>

        <div className="faq-list">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((item, index) => (
              <article
                className={`faq-item ${
                  activeIndex === index ? "active" : ""
                }`}
                key={item.number}
              >
                <button
                  type="button"
                  className="faq-question"
                  aria-expanded={activeIndex === index}
                  onClick={() =>
                    setActiveIndex(
                      activeIndex === index ? null : index
                    )
                  }
                >
                  <span className="faq-number">{item.number}</span>

                  <span className="faq-question-content">
                    <small>{item.category}</small>
                    <strong>{item.question}</strong>
                  </span>

                  <span className="faq-toggle">
                    {activeIndex === index ? "−" : "+"}
                  </span>
                </button>

                <div
                  className={`faq-answer ${
                    activeIndex === index ? "show" : ""
                  }`}
                >
                  <p>{item.answer}</p>
                </div>
              </article>
            ))
          ) : (
            <div className="faq-no-results">
              <span>?</span>
              <h3>No matching questions found.</h3>
              <p>
                Try another search term or choose a different category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  setActiveCategory("All Questions");
                  setActiveIndex(0);
                }}
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* POLICY SUPPORT SECTION */}

      <section className="faq-policy-section">
        <div className="faq-policy-heading">
          <span className="faq-section-label">IMPORTANT INFORMATION</span>
          <h2>
            Clear policies.
            <span> Better understanding.</span>
          </h2>
          <p>
            Review the applicable policy documents for complete
            information about using Broker Streets.
          </p>
        </div>

        <div className="faq-policy-grid">
          {[
            {
              number: "01",
              title: "Payment",
              description: "Understand payment-related information.",
            },
            {
              number: "02",
              title: "Refund Policy",
              description: "Learn about refund requests and conditions.",
            },
            {
              number: "03",
              title: "Terms & Conditions",
              description: "Understand platform usage and responsibilities.",
            },
            {
              number: "04",
              title: "Privacy Policy",
              description: "Learn how information is handled.",
            },
            {
              number: "05",
              title: "Security Policy",
              description: "Explore our approach to data protection.",
            },
          ].map((policy) => (
            <div className="faq-policy-card" key={policy.number}>
              <span>{policy.number}</span>
              <h3>{policy.title}</h3>
              <p>{policy.description}</p>
            </div>
          ))}
        </div>

        <p className="faq-policy-note">
          For official policy terms, please contact the Broker Streets team.
        </p>
      </section>

      {/* FINAL CTA */}

      <section className="faq-bottom">
        <div className="faq-bottom-content">
          <span>STILL HAVE QUESTIONS?</span>

          <h2>
            Let's find the
            <br />
            right answer together.
          </h2>

          <p>
            Our team is ready to help you understand
            Broker Streets and its services.
          </p>

          <a href="/contact" className="faq-bottom-btn">
            Contact our team <span>↗</span>
          </a>
        </div>

        <div className="faq-bottom-visual">
          <div className="faq-bottom-ring ring-one"></div>
          <div className="faq-bottom-ring ring-two"></div>
          <div className="faq-bottom-ring ring-three"></div>
          <span>BS</span>
        </div>
      </section>

    </main>
  );
}

export default FAQ;


import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./FAQ.css";
import Footer from "../components/Footer";
const faqCategories = [
  {
    name: "PAYMENT",
    title: "Payment Information",
    questions: [
      {
        q: "WHAT PAYMENT METHODS ARE ACCEPTED?",
        a: "Broker Streets provides payment options according to the available subscription and service plans. The applicable payment methods and instructions will be displayed or communicated during the purchase process. If you need assistance selecting a payment method, you can contact our team for guidance."
      },
      {
        q: "WHEN WILL MY PAYMENT BE PROCESSED?",
        a: "Payments are processed according to the selected payment method and the payment provider's processing requirements. Once your transaction is successfully completed and recorded, the applicable payment confirmation can be shared through the available confirmation process."
      },
      {
        q: "HOW CAN I CHECK MY PAYMENT STATUS?",
        a: "You can check your payment status through your available transaction details or payment records. If you are unable to find the latest status, contact our support team with your registered account information and transaction reference so we can assist you."
      },
      {
        q: "WHAT SHOULD I DO IF MY PAYMENT FAILS?",
        a: "If your payment fails, first check your internet connection, payment details and available account balance. Avoid making repeated payments until you have checked the previous transaction status. If the amount has been deducted but the payment is still showing as unsuccessful, share the transaction reference with our support team for further assistance."
      },
      {
        q: "WILL I RECEIVE PAYMENT CONFIRMATION?",
        a: "Once a payment is successfully completed and recorded, confirmation will be provided through the applicable payment confirmation process. Keep your transaction reference and payment details safely stored, as they may be required for future payment-related queries."
      },
      {
        q: "CAN I GET ASSISTANCE WITH A PAYMENT-RELATED ISSUE?",
        a: "Yes. If you experience any difficulty with a payment, transaction status or payment confirmation, you can contact the Broker Streets support team. Please include relevant transaction details so that our team can understand the issue and guide you through the next steps."
      }
    ]
  },

  {
    name: "REFUND POLICY",
    title: "Refund Policy",
    questions: [
      {
        q: "DOES BROKER STREETS OFFER REFUNDS?",
        a: "Refund requests are considered according to the applicable refund policy, the type of service purchased and the circumstances of the request. Refund eligibility may vary depending on the subscription or service involved. Customers are encouraged to review the applicable conditions before making a purchase."
      },
      {
        q: "HOW CAN I REQUEST A REFUND?",
        a: "To request a refund, contact the Broker Streets support team through the Contact page. Provide your registered account details, transaction reference, payment information and a clear explanation of the reason for your request. Our team can review the submitted information and guide you through the applicable refund process."
      },
      {
        q: "HOW LONG DOES THE REFUND PROCESS TAKE?",
        a: "The time required to process a refund may depend on the verification process, payment method and payment provider. After your request has been reviewed, the applicable processing information will be communicated to you. Additional time may be required for the refunded amount to appear in your original payment account."
      },
      {
        q: "ARE ALL PAYMENTS ELIGIBLE FOR A REFUND?",
        a: "Not all payments may qualify for a refund. Eligibility depends on the purchased service, applicable refund conditions, service usage and the reason for the request. Each request is reviewed based on the relevant circumstances and applicable policy."
      },
      {
        q: "WHAT IF MY REFUND HAS NOT BEEN RECEIVED?",
        a: "If your refund has not appeared after the communicated processing period, first check your original payment account and transaction history. If the amount is still missing, contact our support team with your refund reference, original transaction details and any available payment confirmation."
      },
      {
        q: "CAN I CANCEL A PURCHASE AND REQUEST A REFUND?",
        a: "If you wish to cancel a subscription or purchased service, contact our support team with your account and purchase details. Cancellation and refund eligibility will be reviewed according to the applicable service conditions and refund policy."
      }
    ]
  },

  {
    name: "PRIVACY POLICY",
    title: "Privacy Policy",
    questions: [
      {
        q: "WHAT INFORMATION DOES BROKER STREETS COLLECT?",
        a: "Broker Streets may collect information required to create and manage your account and provide platform services. This can include your name, contact details, business information, account credentials and relevant transaction or platform usage information. The information collected depends on the features and services you use."
      },
      {
        q: "WHY IS MY BUSINESS INFORMATION COLLECTED?",
        a: "Business information helps us provide a more organized platform experience. It may be used for account management, maintaining business records, supporting platform functionality, assisting with customer queries and providing the services you request. Information is handled according to applicable privacy requirements and the purposes for which it was collected."
      },
      {
        q: "IS MY PERSONAL INFORMATION SHARED WITH OTHERS?",
        a: "Your information is not intended to be shared without a legitimate purpose. Information may be disclosed to relevant service providers when necessary to operate the platform, provide requested services or comply with legal obligations. Any applicable sharing is subject to relevant privacy and data protection requirements."
      },
      {
        q: "HOW IS MY INFORMATION USED?",
        a: "Information collected through the platform may be used to manage your account, maintain business records, support transactions, respond to enquiries and improve platform functionality. We aim to use information only for relevant business and operational purposes and in accordance with applicable privacy requirements."
      },
      {
        q: "HOW CAN I REQUEST ACCESS TO MY INFORMATION?",
        a: "If you want to enquire about the personal or business information associated with your account, you can contact our support team. Provide your registered details and clearly explain your request. Our team can guide you through the applicable verification and information request process."
      },
      {
        q: "HOW LONG IS MY INFORMATION RETAINED?",
        a: "Information may be retained for as long as necessary to provide platform services, maintain relevant business records, fulfil operational requirements and meet applicable legal obligations. Retention periods may vary depending on the type of information and the purpose for which it is maintained."
      }
    ]
  },

  {
    name: "SECURITY POLICY",
    title: "Security & Data Protection",
    questions: [
      {
        q: "HOW DOES BROKER STREETS PROTECT BUSINESS INFORMATION?",
        a: "Protecting business information is an important consideration at Broker Streets. We aim to follow responsible information management practices and apply appropriate security measures to help protect platform information against unauthorized access, misuse and other potential security risks."
      },
      {
        q: "HOW CAN I KEEP MY ACCOUNT SECURE?",
        a: "You can help protect your account by using a strong and unique password, keeping your login credentials confidential and avoiding access through untrusted devices or networks. Always log out when using shared computers and never share your account password with unauthorized individuals."
      },
      {
        q: "WHO CAN ACCESS MY BUSINESS DATA?",
        a: "Access to business information should be limited to authorized individuals according to the applicable account permissions and platform access controls. Users should also take responsibility for managing their account access and sharing business information only with appropriate people."
      },
      {
        q: "WHAT SHOULD I DO IF I NOTICE SUSPICIOUS ACTIVITY?",
        a: "If you notice an unfamiliar login, unexpected account activity or any indication that your account may have been accessed without permission, contact our support team immediately. Include relevant details about the activity so that the issue can be reviewed and appropriate assistance can be provided."
      },
      {
        q: "DOES BROKER STREETS TAKE DATA PRIVACY SERIOUSLY?",
        a: "Yes. Responsible handling of personal and business information is an important part of our platform approach. We aim to maintain appropriate practices for handling information and protecting the confidentiality of business records while supporting the operational needs of our users."
      },
      {
        q: "HOW CAN I REPORT A SECURITY CONCERN?",
        a: "If you discover a possible security issue, suspicious activity or potential unauthorized access, contact our team through the Contact page. Explain what happened and include any relevant information that can help us understand the concern. Avoid sharing passwords or other confidential login credentials when reporting an issue."
      }
    ]
  }
];

function FAQ() {
  const [activeCategory, setActiveCategory] = useState(0);
  const [activeQuestion, setActiveQuestion] = useState(null);

  const selectedCategory = faqCategories[activeCategory];

  const changeCategory = (index) => {
    setActiveCategory(index);
    setActiveQuestion(null);
  };

  return (
    <main className="faq-page">

      {/* CATEGORY NAVIGATION */}
      <section className="faq-category-nav">
        {faqCategories.map((category, index) => (
          <button
            key={category.name}
            className={`faq-category-btn ${
              activeCategory === index ? "active" : ""
            }`}
            onClick={() => changeCategory(index)}
          >
            {category.name}
          </button>
        ))}
      </section>

      {/* FAQ HEADING */}
      <section className="faq-heading">
        <h1>{selectedCategory.title}</h1>
      </section>

      {/* FAQ ACCORDION */}
      <section className="faq-accordion-section">
        <div className="faq-accordion-list">

          {selectedCategory.questions.map((item, index) => (
            <article
              className={`faq-accordion-item ${
                activeQuestion === index ? "active" : ""
              }`}
              key={item.q}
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

      {/* BOTTOM SUPPORT SECTION */}
      <section className="faq-support">
        <p>NEED MORE INFORMATION?</p>
        <h2>We're here to help.</h2>
        <Link to="/contact" className="faq-support-link">
          Contact Our Team ↗
        </Link>
      </section>
      <Footer />

    </main>
    
  );
  
}

export default FAQ;

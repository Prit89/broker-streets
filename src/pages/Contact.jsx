
import React, { useState } from "react";
import { Link } from "react-router-dom";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Connect this form to your backend or email service later.
    console.log("Contact enquiry:", formData);
    alert("Thank you! Your enquiry has been submitted.");

    setFormData({
      name: "",
      email: "",
      company: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  return (
    <main className="bs-contact">

      {/* HERO SECTION */}
      <section className="bs-contact-hero">
        <div className="bs-contact-container">
          <span className="bs-contact-eyebrow">
            CONTACT BROKER STREETS
          </span>

          <h1>
            Let's make your
            <span> diamond business </span>
            more organised.
          </h1>

          <p>
            Have questions about Broker Streets? Our team is here to
            understand your business needs and help you find a better
            way to manage your financial operations.
          </p>

          <div className="bs-contact-hero-links">
            <a href="#contact-form" className="bs-contact-btn">
              Get in Touch <span>↗</span>
            </a>

            <a href="#contact-details" className="bs-contact-text-link">
              Explore contact details ↓
            </a>
          </div>
        </div>

        <div className="bs-contact-hero-decoration">
          <div className="bs-contact-decoration-card">
            <span className="bs-decoration-icon">◇</span>
            <div>
              <strong>Better business management.</strong>
              <p>One organised workspace.</p>
            </div>
          </div>
          <div className="bs-decoration-line"></div>
          <span className="bs-decoration-circle"></span>
        </div>
      </section>

      {/* CONTACT DETAILS */}
      <section className="bs-contact-details" id="contact-details">
        <div className="bs-contact-container">
          <div className="bs-contact-section-heading">
            <span className="bs-contact-eyebrow">WE'RE HERE TO HELP</span>
            <h2>Start a conversation with us.</h2>
            <p>
              Whether you want to explore the platform, discuss your
              requirements, or learn more about our services, we'd
              be happy to hear from you.
            </p>
          </div>

          <div className="bs-contact-info-grid">
            <div className="bs-contact-info-card">
              <div className="bs-info-icon">✉</div>
              <span>Email Us</span>
              <h3>General Enquiries</h3>
              <p>For product information and business enquiries.</p>
              <a href="mailto:info@brokerstreets.com">
                info@brokerstreets.com ↗
              </a>
            </div>

            <div className="bs-contact-info-card">
              <div className="bs-info-icon">⌖</div>
              <span>Our Focus</span>
              <h3>Diamond Businesses</h3>
              <p>
                Built for traders, brokers and retailers in the
                diamond industry.
              </p>
              <a href="#contact-form">Discuss your business ↗</a>
            </div>

            <div className="bs-contact-info-card">
              <div className="bs-info-icon">◷</div>
              <span>Availability</span>
              <h3>Business Enquiries</h3>
              <p>
                Send us your requirements and our team will get
                back to you.
              </p>
              <a href="#contact-form">Send an enquiry ↗</a>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="bs-contact-form-section" id="contact-form">
        <div className="bs-contact-container bs-contact-form-layout">

          <div className="bs-contact-form-intro">
            <span className="bs-contact-eyebrow">LET'S CONNECT</span>
            <h2>
              Tell us what your
              <span> business needs.</span>
            </h2>
            <p>
              Share a few details about your business and what
              you're looking for. We'll use your enquiry to
              understand how Broker Streets may help.
            </p>

            <div className="bs-contact-form-note">
              <div className="bs-note-icon">✓</div>
              <div>
                <strong>Personalised assistance</strong>
                <p>
                  Every business works differently. Tell us about
                  your requirements so we can guide you accordingly.
                </p>
              </div>
            </div>
          </div>

          <form className="bs-contact-form" onSubmit={handleSubmit}>
            <div className="bs-form-heading">
              <h3>Send us an enquiry</h3>
              <p>Fill in the details below to get started.</p>
            </div>

            <div className="bs-form-row">
              <div className="bs-form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="bs-form-group">
                <label htmlFor="email">Business Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="you@company.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="bs-form-row">
              <div className="bs-form-group">
                <label htmlFor="company">Company Name</label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  placeholder="Your business name"
                  value={formData.company}
                  onChange={handleChange}
                />
              </div>

              <div className="bs-form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="bs-form-group">
              <label htmlFor="subject">What would you like to discuss? *</label>
              <select
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
              >
                <option value="">Select an enquiry type</option>
                <option value="Product Demonstration">Product Demonstration</option>
                <option value="Platform Information">Platform Information</option>
                <option value="Business Enquiry">Business Enquiry</option>
                <option value="Partnership">Partnership</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="bs-form-group">
              <label htmlFor="message">Your Message *</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Tell us a little about your business and requirements..."
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="bs-contact-submit">
              Submit Enquiry <span>↗</span>
            </button>

            <p className="bs-form-privacy">
              Your information will only be used to respond to your enquiry.
            </p>
          </form>
        </div>
      </section>

      {/* CLOSING SECTION */}
      <section className="bs-contact-bottom">
        <div className="bs-contact-container">
          <div>
            <span className="bs-contact-eyebrow">BROKER STREETS</span>
            <h2>Better clarity starts with a conversation.</h2>
            <p>
              Discover a more organised approach to managing
              your diamond business.
            </p>
          </div>

          <Link to="/features" className="bs-contact-bottom-btn">
            Explore the Platform ↗
          </Link>
        </div>
      </section>

    </main>
  );
};

export default Contact;

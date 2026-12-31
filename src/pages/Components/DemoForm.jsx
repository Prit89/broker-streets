import React from "react";
function DemoForm() {
  return (
    <section className="demo-form-section" id="demo-form">
      <div className="demo-form-container">
        <div className="demo-form-content">
          <span className="demo-form-label">BOOK A DEMO</span>

          <h2>
            Let's Understand Your
            <span> Business Needs</span>
          </h2>

          <p>
            Share a few details about your diamond business.
            Our team will help you discover how Broker Streets
            can simplify your daily operations.
          </p>
        </div>

        <form className="demo-form">
          <div className="form-group">
            <label htmlFor="fullName">Full Name</label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Business Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your business email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              placeholder="Enter your phone number"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="businessType">Business Type</label>
            <select id="businessType" name="businessType" required>
              <option value="">Select business type</option>
              <option value="diamond-broker">Diamond Broker</option>
              <option value="diamond-trader">Diamond Trader</option>
              <option value="diamond-manufacturer">Diamond Manufacturer</option>
              <option value="diamond-retailer">Diamond Retailer</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="message">Additional Requirements</label>
            <textarea
              id="message"
              name="message"
              placeholder="Tell us about your business requirements..."
              rows="4"
            />
          </div>

          <button type="submit" className="demo-form-submit">
            Request a Demo
          </button>
        </form>
      </div>
    </section>
  );
}

export default DemoForm;
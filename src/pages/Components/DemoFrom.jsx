
import React, { useState } from "react";
import "./DemoFrom.css";

function DemoFrom({ onContinue }) {
  const [formData, setFormData] = useState({
    name: "",
    businessName: "",
    email: "",
    phone: "",
    businessType: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (typeof onContinue !== "function") {
      setError("Booking form connection is unavailable. Please try again.");
      return;
    }

    const customerDetails = {
      name: formData.name.trim(),
      businessName: formData.businessName.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      businessType: formData.businessType,
    };

    onContinue(customerDetails);
  };

  return (
    <section className="demo-form-section" id="demo-form">
      <div className="demo-form-container">

        {/* LEFT INFORMATION PANEL */}
        <div className="demo-form-info">

          <span className="demo-form-label">
            GET STARTED WITH BROKER STREETS
          </span>

          <h2>
            Your Business.
            <br />
            Your Control.
            <br />
            <span>One Smart Platform.</span>
          </h2>

          <p className="demo-form-description">
            Discover a smarter way to manage your diamond
            business. Get a personalized walkthrough of
            Broker Streets and explore how it simplifies
            your daily financial operations.
          </p>

          <div className="demo-form-benefits">

            <div className="demo-form-benefit">
              <span className="demo-form-check">✓</span>
              <div>
                <h4>Organized Business Operations</h4>
                <p>Manage your business activities in one place.</p>
              </div>
            </div>

            <div className="demo-form-benefit">
              <span className="demo-form-check">✓</span>
              <div>
                <h4>Clear Financial Overview</h4>
                <p>Keep track of deals, brokerage and payments.</p>
              </div>
            </div>

            <div className="demo-form-benefit">
              <span className="demo-form-check">✓</span>
              <div>
                <h4>Built for Diamond Businesses</h4>
                <p>Designed around your industry workflow.</p>
              </div>
            </div>

          </div>

          <div className="demo-form-trust">
            <span className="demo-form-trust-icon">✦</span>
            <p>
              A personalized product demonstration
              designed around your business needs.
            </p>
          </div>

        </div>

        {/* RIGHT FORM PANEL */}
        <div className="demo-form-card">

          <div className="demo-form-card-header">
            <div>
              <span className="demo-form-step">
                STEP 01 / 02
              </span>

              <h3>Your Business Details</h3>

              <p>
                Tell us about your business to continue
                to demo scheduling.
              </p>
            </div>

            <div className="demo-form-step-icon">
              01
            </div>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="demo-form-grid">

              {/* FULL NAME */}
              <div className="demo-form-group">
                <label htmlFor="demo-name">
                  Full Name <span>*</span>
                </label>

                <input
                  id="demo-name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  autoComplete="name"
                  minLength={2}
                  maxLength={80}
                  required
                />
              </div>

              {/* BUSINESS NAME */}
              <div className="demo-form-group">
                <label htmlFor="demo-business">
                  Business Name <span>*</span>
                </label>

                <input
                  id="demo-business"
                  type="text"
                  name="businessName"
                  placeholder="Enter your business name"
                  value={formData.businessName}
                  onChange={handleChange}
                  autoComplete="organization"
                  maxLength={100}
                  required
                />
              </div>

              {/* EMAIL */}
              <div className="demo-form-group">
                <label htmlFor="demo-email">
                  Business Email <span>*</span>
                </label>

                <input
                  id="demo-email"
                  type="email"
                  name="email"
                  placeholder="name@company.com"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  maxLength={254}
                  required
                />
              </div>

              {/* PHONE */}
              <div className="demo-form-group">
                <label htmlFor="demo-phone">
                  Phone Number <span>*</span>
                </label>

                <input
                  id="demo-phone"
                  type="tel"
                  name="phone"
                  placeholder="+91 98765 43210"
                  value={formData.phone}
                  onChange={handleChange}
                  autoComplete="tel"
                  pattern="[0-9+() \-]{7,20}"
                  title="Enter a valid phone number"
                  required
                />
              </div>

              {/* BUSINESS TYPE */}
              <div className="demo-form-group demo-form-full">
                <label htmlFor="demo-business-type">
                  Business Type <span>*</span>
                </label>

                <select
                  id="demo-business-type"
                  name="businessType"
                  value={formData.businessType}
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled>
                    Select your business type
                  </option>

                  <option value="Diamond Broker">
                    Diamond Broker
                  </option>

                  <option value="Diamond Trader">
                    Diamond Trader
                  </option>

                  <option value="Diamond Retailer">
                    Diamond Retailer
                  </option>

                  <option value="Other">
                    Other
                  </option>
                </select>
              </div>

            </div>

            {error && (
              <p className="demo-form-error" role="alert">
                {error}
              </p>
            )}

            <div className="demo-form-submit-area">

              <button
                type="submit"
                className="demo-form-submit"
              >
                Continue to Book Your Demo
                <span aria-hidden="true">→</span>
              </button>

              <p className="demo-form-privacy">
                Your business information is used to
                prepare your personalized product demo.
              </p>

            </div>

          </form>
        </div>

      </div>
    </section>
  );
}

export default DemoFrom;

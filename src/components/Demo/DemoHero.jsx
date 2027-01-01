
import React, { useState } from "react";
import "./DemoHero.css";

function DemoHero() {
  const [teamSize, setTeamSize] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const teamSizes = [
    "Just me",
    "1-20",
    "21-200",
    "201-1000",
    "1001-2000",
    "2001+",
  ];

  const handleTeamSelect = (size) => {
    setTeamSize(size);
    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="demo-hero">
      <div className="demo-hero-container">

        {/* LEFT CONTENT */}
        <div className="demo-hero-content">

          <span className="demo-hero-badge">
            Talk to sales
          </span>

          <h1>
            Talk to a
            <br />
            Broker Streets
            <br />
            expert
          </h1>

          <p className="demo-hero-description">
            Meet our solutions team to explore how Broker Streets
            can simplify your brokerage operations, streamline
            payments, and help your business grow.
          </p>

          <div className="demo-hero-benefits">
            <div className="demo-benefit">
              <span className="demo-benefit-check">✓</span>
              A walkthrough of your business requirements
            </div>

            <div className="demo-benefit">
              <span className="demo-benefit-check">✓</span>
              Discover features that fit your team
            </div>

            <div className="demo-benefit">
              <span className="demo-benefit-check">✓</span>
              Guidance on setup and implementation
            </div>
          </div>

          <div className="demo-hero-trust">
            <div className="demo-trust-icon">B</div>
            <p>
              You'll talk directly with our solutions team.
            </p>
          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="demo-hero-card">

          {!showForm ? (

            /* STEP 1 - TEAM SIZE */
            <div className="demo-selection-view">

              <h2>Talk to our solutions team</h2>

              <p className="demo-card-subtitle">
                How big is your team?
              </p>

              <div className="demo-team-options">

                {teamSizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className="demo-team-option"
                    onClick={() => handleTeamSelect(size)}
                  >
                    {size}
                  </button>
                ))}

                <button
                  type="button"
                  className="demo-team-help"
                  onClick={() => handleTeamSelect("I need help")}
                >
                  I need help
                </button>

              </div>

              <p className="demo-card-footer">
                Pick a size to tell us about your team.
              </p>

            </div>

          ) : (

            /* STEP 2 - CONTACT FORM */
            <div className="demo-form-view">

              {!submitted ? (
                <>
                  <div className="demo-form-heading">
                    <h2>Talk to our solutions team</h2>

                    <p>
                      Team size: <strong>{teamSize}</strong>
                    </p>
                  </div>

                  <form onSubmit={handleSubmit}>

                    <div className="demo-form-group">
                      <label htmlFor="demo-name">Name</label>

                      <input
                        id="demo-name"
                        type="text"
                        placeholder="Jane Doe"
                        required
                      />
                    </div>

                    <div className="demo-form-group">
                      <label htmlFor="demo-email">Email</label>

                      <input
                        id="demo-email"
                        type="email"
                        placeholder="jane@company.com"
                        required
                      />
                    </div>

                    <div className="demo-form-group">
                      <label htmlFor="demo-message">
                        How can we help?
                      </label>

                      <textarea
                        id="demo-message"
                        placeholder="Tell us about your team and what you need"
                        rows="3"
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      className="demo-form-submit"
                    >
                      Submit
                    </button>

                  </form>

                  <button
                    type="button"
                    className="demo-back-button"
                    onClick={() => setShowForm(false)}
                  >
                    ← Back to team size
                  </button>
                </>
              ) : (

                <div className="demo-form-success">
                  <div className="demo-success-icon">✓</div>

                  <h2>Thank you!</h2>

                  <p>
                    Your form has been submitted successfully.
                  </p>
                </div>

              )}

            </div>

          )}

        </div>

      </div>
    </section>
  );
}

export default DemoHero;

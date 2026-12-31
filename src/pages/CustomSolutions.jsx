
import React from "react";
import "./CustomSolutions.css";

const solutions = [
  {
    number: "01",
    icon: "◇",
    title: "Tailored Business Solutions",
    text: "Explore solutions designed around the unique requirements, goals and working style of your diamond business.",
    tag: "PERSONALIZED APPROACH"
  },
  {
    number: "02",
    icon: "⌘",
    title: "Flexible Features",
    text: "Discover flexible features that can support your business workflow and make daily operations more organized.",
    tag: "FLEXIBLE WORKFLOW"
  },
  {
    number: "03",
    icon: "↗",
    title: "Dedicated Support",
    text: "Connect with our team to discuss your requirements and understand the right solution for your business.",
    tag: "HERE TO HELP"
  }
];

const steps = [
  {
    number: "01",
    title: "Understand",
    text: "We start by learning about your business, your goals and your specific requirements."
  },
  {
    number: "02",
    title: "Explore",
    text: "Together, we explore possible solutions that align with your business needs."
  },
  {
    number: "03",
    title: "Move Forward",
    text: "Get guidance on the next steps towards a solution that works for your business."
  }
];

function CustomSolutions() {
  return (
    <main className="custom-page">

      {/* HERO SECTION */}
      <section className="custom-hero">
        <div className="custom-hero-content">
          <div className="custom-eyebrow">
            <span className="eyebrow-line"></span>
            BUILT AROUND YOUR BUSINESS
          </div>

          <h1>
            Your business is unique.
            <span>Your solution should be too.</span>
          </h1>

          <p>
            Every business has its own way of working. Discover a
            more personalized approach with solutions designed
            around your requirements.
          </p>

          <div className="custom-hero-actions">
            <a href="/demo" className="custom-primary-btn">
              Let's discuss your needs <span>↗</span>
            </a>
            <a href="/contact" className="custom-text-link">
              Talk to our team <span>→</span>
            </a>
          </div>

          <div className="custom-trust-note">
            <span className="trust-dot"></span>
            A business-first approach to better solutions
          </div>
        </div>

        <div className="custom-visual">
          <div className="visual-orbit orbit-one"></div>
          <div className="visual-orbit orbit-two"></div>
          <div className="visual-orbit orbit-three"></div>

          <div className="visual-glow"></div>

          <div className="visual-card">
            <div className="visual-card-top">
              <span className="visual-card-label">BROKER STREETS</span>
              <span className="visual-status">
                <i></i> YOUR BUSINESS
              </span>
            </div>

            <div className="visual-diamond-wrap">
              <div className="visual-diamond">◇</div>
              <div className="diamond-ring"></div>
            </div>

            <h3>Made for your workflow.</h3>
            <p>Thoughtful solutions. Business-focused approach.</p>

            <div className="visual-card-footer">
              <span>PERSONALIZED</span>
              <span>FLEXIBLE</span>
              <span>CONNECTED</span>
            </div>
          </div>

          <div className="floating-label floating-one">
            <span>✦</span> Flexible solutions
          </div>

          <div className="floating-label floating-two">
            <span>✓</span> Your business, your way
          </div>

          <div className="visual-small-dot dot-one"></div>
          <div className="visual-small-dot dot-two"></div>
        </div>
      </section>

      {/* SOLUTIONS SECTION */}
      <section className="custom-solutions">
        <div className="custom-section-heading">
          <div className="custom-eyebrow">
            <span className="eyebrow-line"></span>
            WHAT WE OFFER
          </div>

          <h2>
            The right approach
            <span> starts with understanding.</span>
          </h2>

          <p>
            Explore ways we can understand your business and
            help identify a solution that fits your needs.
          </p>
        </div>

        <div className="custom-grid">
          {solutions.map((item) => (
            <article className="custom-card" key={item.number}>
              <div className="custom-card-top">
                <div className="custom-icon">{item.icon}</div>
                <span className="custom-card-number">{item.number}</span>
              </div>

              <div className="custom-card-content">
                <span className="custom-card-tag">{item.tag}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>

              <a href="/contact" className="custom-card-link">
                Explore with us <span>↗</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="custom-process">
        <div className="process-heading">
          <div className="custom-eyebrow">
            <span className="eyebrow-line"></span>
            HOW IT WORKS
          </div>

          <h2>
            From your requirements
            <span> to the right direction.</span>
          </h2>

          <p>
            A straightforward approach to understanding your
            business and exploring suitable solutions.
          </p>
        </div>

        <div className="process-grid">
          {steps.map((step, index) => (
            <article className="process-item" key={step.number}>
              <div className="process-number">{step.number}</div>

              {index !== steps.length - 1 && (
                <div className="process-connector"></div>
              )}

              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* CUSTOMER EXPERIENCE */}
      <section className="satisfaction-section">
        <div className="satisfaction-content">
          <div className="custom-eyebrow">
            <span className="eyebrow-line"></span>
            CUSTOMER EXPERIENCE MATTERS
          </div>

          <h2>
            Your business goals.
            <span> Our starting point.</span>
          </h2>

          <p>
            We believe better solutions begin with better
            conversations. Tell us what your business needs
            and let's explore the possibilities together.
          </p>

          <a href="/contact" className="satisfaction-btn">
            Share your requirements <span>↗</span>
          </a>
        </div>

        <div className="satisfaction-card">
          <div className="satisfaction-card-top">
            <div className="satisfaction-symbol">✳</div>
            <span>OUR APPROACH</span>
          </div>

          <h3>Listen. Understand. Explore.</h3>

          <p>
            Your requirements deserve attention. We focus on
            understanding your needs before exploring the
            right direction.
          </p>

          <div className="satisfaction-bottom">
            <span>YOUR BUSINESS COMES FIRST</span>
            <span className="satisfaction-arrow">↗</span>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="custom-final">
        <div className="final-decoration final-decoration-one"></div>
        <div className="final-decoration final-decoration-two"></div>

        <div className="custom-final-content">
          <span className="final-label">LET'S BUILD A BETTER WAY FORWARD</span>

          <h2>
            Let's find the right
            <span> solution for your business.</span>
          </h2>

          <p>
            Start a conversation with Broker Streets and
            share what your business needs.
          </p>

          <a href="/demo" className="final-cta-btn">
            Book a Demo <span>↗</span>
          </a>
        </div>
      </section>

    </main>
  );
}

export default CustomSolutions;

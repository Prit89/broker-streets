import React from "react";
import "./CustomSolutions.css";

const solutions = [
  {
    icon: "💎",
    title: "Tailored Business Solutions",
    text: "Explore solutions designed around the unique requirements of your diamond business."
  },
  {
    icon: "⚙️",
    title: "Flexible Features",
    text: "Discover flexible features that can support your business workflow and daily operations."
  },
  {
    icon: "🤝",
    title: "Dedicated Support",
    text: "Get guidance to understand the platform and identify the right business solution."
  }
];

function CustomSolutions() {
  return (
    <main className="custom-page">
      <section className="custom-hero">
        <div className="custom-hero-content">
          <span className="custom-label">BUILT AROUND YOUR BUSINESS</span>
          <h1>
            Your business is unique.
            <span> Your solution should be too.</span>
          </h1>
          <p>
            Explore flexible solutions designed to support
            your business needs and help your team work smarter.
          </p>
          <a href="/demo" className="custom-btn">Let's discuss your needs ↗</a>
        </div>

        <div className="custom-showcase">
          <div className="showcase-circle circle-one"></div>
          <div className="showcase-circle circle-two"></div>
          <div className="showcase-main-card">
            <span>YOUR BUSINESS</span>
            <div className="showcase-diamond">💎</div>
            <h3>Made for your workflow</h3>
            <p>Flexible. Connected. Business-focused.</p>
          </div>
          <div className="showcase-tag tag-one">✦ Flexible solutions</div>
          <div className="showcase-tag tag-two">✓ Business focused</div>
        </div>
      </section>

      <section className="custom-solutions">
        <div className="custom-section-heading">
          <span>WHAT WE OFFER</span>
          <h2>Solutions that move your business forward.</h2>
          <p>Explore the possibilities for your business.</p>
        </div>

        <div className="custom-grid">
          {solutions.map((item, index) => (
            <article className="custom-card" key={item.title}
              style={{ animationDelay: `${index * 0.15}s` }}>
              <div className="custom-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <a href="/contact">Explore solution <span>↗</span></a>
            </article>
          ))}
        </div>
      </section>

      <section className="satisfaction-section">
        <div className="satisfaction-content">
          <span className="custom-label">CUSTOMER EXPERIENCE MATTERS</span>
          <h2>Built around your needs. Focused on your success.</h2>
          <p>
            Your business goals matter. Let's understand your requirements
            and explore how Broker Streets can support your journey.
          </p>
          <a href="/contact" className="satisfaction-btn">
            Share your requirements ↗
          </a>
        </div>

        <div className="satisfaction-card">
          <div className="satisfaction-stars">★★★★★</div>
          <h3>Customer satisfaction</h3>
          <p>
            Every business has different needs. We believe in listening,
            understanding and building better experiences.
          </p>
          <div className="satisfaction-bottom">
            <span>YOUR FEEDBACK MATTERS</span>
            <span className="satisfaction-heart">♥</span>
          </div>
        </div>
      </section>

      <section className="custom-final">
        <span>READY TO GET STARTED?</span>
        <h2>Let's create the right solution for your business.</h2>
        <a href="/demo">Book a Demo ↗</a>
      </section>
    </main>
  );
}

export default CustomSolutions;

import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="bs-footer">

      <div className="bs-footer-main">

        <div className="bs-footer-brand">
          <Link to="/" className="bs-footer-logo">
            BROKER <strong>STREETS.</strong>
          </Link>

          <p>
            Bringing clarity and organization to
            financial management for diamond businesses.
          </p>
        </div>

        <div className="bs-footer-column">
          <h4>Platform</h4>
          <Link to="/features">Features</Link>
          <Link to="/how-it-works">How It Works</Link>
          <Link to="/industries">Industries</Link>
          <Link to="/pricing">Pricing</Link>
        </div>

        <div className="bs-footer-column">
          <h4>Company</h4>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/faq">FAQ</Link>
          <Link to="/security">Security</Link>
        </div>

        <div className="bs-footer-column">
          <h4>Get Started</h4>
          <Link to="/demo">Book a Demo ↗</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

      </div>

      <div className="bs-footer-bottom">
        <span>
          © {new Date().getFullYear()} Broker Streets. All rights reserved.
        </span>

        <span>Built for Better Business Management.</span>
      </div>

    </footer>
  );
}

export default Footer;

import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const columns = [
  {
    title: "Platform",
    links: [
      ["Features", "/features"],
      ["How It Works", "/how-it-works"],
      ["Industries", "/industries"],
      ["Pricing", "/pricing"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About Us", "/about"],
      ["Contact", "/contact"],
      ["FAQ", "/faq"],
      ["Security", "/security"],
      ["Custom Solutions", "/custom-solutions"]
    ],
  },
];

function Footer() {
  return (
    <footer className="bs-footer">
      <div className="bs-footer-inner">
        <div className="bs-footer-main">
          <div className="bs-footer-brand">
            <Link to="/" className="bs-footer-logo">
              BROKER <strong>STREETS.</strong>
            </Link>
            <p>
              Bringing clarity and organization to financial management for
              diamond businesses.
            </p>
          </div>

          {columns.map((column) => (
            <nav
              key={column.title}
              className="bs-footer-column"
              aria-label={column.title}
            >
              <h4>{column.title}</h4>
              {column.links.map(([label, path]) => (
                <Link key={label} to={path}>
                  {label}
                </Link>
              ))}
            </nav>
          ))}

          <div className="bs-footer-cta">
            {/* Brilliant-cut diamond outline */}
            <svg className="bs-footer-gem" viewBox="0 0 120 100" aria-hidden="true">
              <path d="M30 8H90L116 36L60 96L4 36Z M4 36H116 M30 8L42 36L60 8L78 36L90 8 M42 36L60 96L78 36" />
            </svg>
            <h4>Get Started</h4>
            <p>See how your accounts look when everything is in one place.</p>
            <Link to="/demo" className="bs-footer-button">
              Book a Demo <span aria-hidden="true">↗</span>
            </Link>
            <Link to="/contact" className="bs-footer-secondary">
              Contact Us
            </Link>
            <Link to="/custom-solutions" className="bs-footer-secondary">
              Custom Solutions
            </Link>
          </div>
        </div>

        <div className="bs-footer-bottom">
          <span>
            © {new Date().getFullYear()} Broker Streets. All rights reserved.
          </span>
          <span>Built for Better Business Management.</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
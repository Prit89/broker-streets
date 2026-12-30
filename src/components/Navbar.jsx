
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/transparent-logo-1.png";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const closeMenus = () => {
    setMenuOpen(false);
    setDropdownOpen(false);
  };

  const navClass = ({ isActive }) =>
    isActive ? "nav-item active" : "nav-item";

  return (
    <header className="navbar">
      {/* LOGO */}
      <NavLink to="/" className="brand" onClick={closeMenus}>
        <img src={logo} alt="Broker Streets" />
      </NavLink>

      {/* MOBILE MENU BUTTON */}
      <button
        className={`menu-toggle ${menuOpen ? "open" : ""}`}
        onClick={() => {
          setMenuOpen(!menuOpen);
          setDropdownOpen(false);
        }}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {/* NAVIGATION */}
      <nav className={`nav-links ${menuOpen ? "show" : ""}`}>
        <NavLink to="/" end className={navClass} onClick={closeMenus}>
          Home
        </NavLink>

        <NavLink to="/features" className={navClass} onClick={closeMenus}>
          Features
        </NavLink>

        <NavLink to="/pricing" className={navClass} onClick={closeMenus}>
          Pricing
        </NavLink>

        <NavLink to="/about" className={navClass} onClick={closeMenus}>
          About Us
        </NavLink>

        <NavLink to="/contact" className={navClass} onClick={closeMenus}>
          Contact
        </NavLink>

        {/* MORE DROPDOWN */}
        <div className={`dropdown ${dropdownOpen ? "dropdown-open" : ""}`}>
          <button
            className="dropdown-btn"
            onClick={() => setDropdownOpen(!dropdownOpen)}
            aria-expanded={dropdownOpen}
          >
            More
            <span className="dropdown-arrow">
              {dropdownOpen ? "⌃" : "⌄"}
            </span>
          </button>

          {dropdownOpen && (
            <div className="dropdown-menu">
              <NavLink to="/how-it-works" className={navClass} onClick={closeMenus}>
                How It Works
              </NavLink>

              <NavLink to="/industries" className={navClass} onClick={closeMenus}>
                Industries We Serve
              </NavLink>

              <NavLink to="/security" className={navClass} onClick={closeMenus}>
                Security & Data Protection
              </NavLink>

              <NavLink to="/faq" className={navClass} onClick={closeMenus}>
                FAQ
              </NavLink>

              <NavLink to="/custom-solutions" className={navClass} onClick={closeMenus}>
                Custom Solutions
              </NavLink>
            </div>
          )}
        </div>

        {/* DEMO BUTTON */}
        <NavLink to="/demo" className="nav-cta" onClick={closeMenus}>
          Book a Demo <span>↗</span>
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;

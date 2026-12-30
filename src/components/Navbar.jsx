
import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/transparent-logo-1.png";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const closeMenus = () => {
    setMenuOpen(false);
    setDropdownOpen(false);
  };

  return (
    <header className="navbar">
      <Link to="/" className="brand" onClick={closeMenus}>
        <img src={logo} alt="Broker Streets" />
      </Link>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        ☰
      </button>

      <nav className={menuOpen ? "nav-links active" : "nav-links"}>
        <Link to="/" onClick={closeMenus}>Home</Link>
        <Link to="/features" onClick={closeMenus}>Features</Link>
        <Link to="/pricing" onClick={closeMenus}>Pricing</Link>
        <Link to="/about" onClick={closeMenus}>About Us</Link>
        <Link to="/contact" onClick={closeMenus}>Contact</Link>
        

        {/* Dropdown menu */}
        <div className="dropdown">
          <button
            className="dropdown-btn"
            onClick={() => setDropdownOpen(!dropdownOpen)}
            aria-expanded={dropdownOpen}
          >
            More <span>{dropdownOpen ? "⌃" : "⌄"}</span>
          </button>

          {dropdownOpen && (
            <div className="dropdown-menu">
              <Link to="/how-it-works" onClick={closeMenus}>
                How It Works
              </Link>

              <Link to="/industries" onClick={closeMenus}>
                Industries We Serve
              </Link>

              <Link to="/security" onClick={closeMenus}>
                Security & Data Protection
              </Link>

              <Link to="/faq" onClick={closeMenus}>
                FAQ
              </Link>

              <Link to="/custom-solution" onClick={closeMenus}>
                Custom Solutions
              </Link>
            </div>
          )}
        </div>

        <Link to="/demo" className="nav-cta" onClick={closeMenus}>
          Book a Demo ↗
        </Link>
      </nav>
    </header>
  );
}

export default Navbar;

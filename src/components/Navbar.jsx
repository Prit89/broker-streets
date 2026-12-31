
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/BS1.png";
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

        <NavLink to="/contact" className={navClass} onClick={closeMenus}>
          Contact
        </NavLink>

        {/* MORE DROPDOWN */}
        
        {/* DEMO BUTTON */}
        <NavLink to="/demo" className="nav-cta" onClick={closeMenus}>
          Book a Demo <span>↗</span>
        </NavLink>
      </nav>
    </header>
  );
}


export default Navbar;

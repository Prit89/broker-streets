
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';

function Navbar() {
  const [dropdown, setDropdown] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const closeMenu = () => {
    setDropdown(false);
    setMobileMenu(false);
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo" onClick={closeMenu}>
        BROKER<span>STREETS</span>
      </Link>

      <button
        className="mobile-toggle"
        onClick={() => setMobileMenu(!mobileMenu)}
        aria-label="Toggle navigation"
      >
        {mobileMenu ? <X /> : <Menu />}
      </button>

      <div className={`nav-links ${mobileMenu ? 'active' : ''}`}>
        <Link to="/" onClick={closeMenu}>Home</Link>
        <Link to="/features" onClick={closeMenu}>Features</Link>
        <Link to="/pricing" onClick={closeMenu}>Pricing</Link>
        <Link to="/about" onClick={closeMenu}>About Us</Link>
        <Link to="/contact" onClick={closeMenu}>Contact Us</Link>

        <div className="dropdown">
          <button
            className="dropdown-toggle"
            onClick={() => setDropdown(!dropdown)}
            aria-expanded={dropdown}
          >
            Explore <ChevronDown size={16} />
          </button>

          {dropdown && (
            <div className="dropdown-menu">
              <Link to="/features#how-it-works" onClick={closeMenu}>
                How It Works
              </Link>
              <Link to="/features#faq" onClick={closeMenu}>
                FAQ
              </Link>
              <Link to="/about#industries" onClick={closeMenu}>
                Industries We Serve
              </Link>
              <Link to="/features#security" onClick={closeMenu}>
                Security & Data Protection
              </Link>
              <Link to="/pricing#custom-solution" onClick={closeMenu}>
                Request a Custom Solution
              </Link>
            </div>
          )}
        </div>

        <Link
          to="/book-demo"
          className="demo-button"
          onClick={closeMenu}
        >
          Book a Demo
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;

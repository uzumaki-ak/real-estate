import React, { useState } from "react";
import "./Header.css";
import useHeaderColor from "../../hooks/useHeaderColor";
import OutsideClickHandler from "react-outside-click-handler";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";

const NavItem = ({ to, text }) => (
  <NavLink to={to} className="h-nav-item">
    <span className="h-nav-text-original">{text}</span>
    <span className="h-nav-text-hover">{text}</span>
  </NavLink>
);

const Header = () => {
  const [menuOpened, setMenuOpened] = useState(false);
  const isScrolled = useHeaderColor();
  const navigate = useNavigate();
  const location = useLocation();

  // If not on homepage, or if scrolled, show the dark frosted glass
  const isDark = isScrolled || location.pathname !== "/";

  return (
    <section className="h-wrapper">
      <div className="flexCenter innerWidth" style={{ padding: "0 1.5rem" }}>
        <nav className={`h-capsule ${isDark ? 'scrolled' : ''}`} style={{ marginTop: "1rem", position: "relative" }}>
          <Link to="/" className="h-logo">
            <img src="/logo.png" alt="logo" width={80} />
          </Link>

          <div className="h-desktop-menu">
            <NavItem to="/properties" text="Properties" />
            <NavItem to="/blog" text="Blog" />
            <a href="/#contact" className="h-nav-item">
              <span className="h-nav-text-original">Contact</span>
              <span className="h-nav-text-hover">Contact</span>
            </a>
          </div>

          <div className="h-desktop-actions">
            <button className="h-btn-outline" onClick={() => window.location.href = "/#contact"}>Contact</button>
            <button className="h-btn-solid" onClick={() => navigate("/properties")}>Get Started</button>
          </div>

          {/* Mobile menu toggle */}
          <button className="h-menu-toggle" onClick={() => setMenuOpened(!menuOpened)}>
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
              {menuOpened ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

          {/* Mobile menu dropdown */}
          <OutsideClickHandler onOutsideClick={() => setMenuOpened(false)}>
            <div className={`h-mobile-menu ${menuOpened ? 'open' : ''}`}>
              <NavLink to="/properties" onClick={() => setMenuOpened(false)}>Properties</NavLink>
              <NavLink to="/blog" onClick={() => setMenuOpened(false)}>Blog</NavLink>
              <a href="/#contact" onClick={() => setMenuOpened(false)}>Contact</a>
              <button className="h-btn-outline" onClick={() => { window.location.href = "/#contact"; setMenuOpened(false); }}>Contact</button>
              <button className="h-btn-solid" onClick={() => { navigate("/properties"); setMenuOpened(false); }}>Get Started</button>
            </div>
          </OutsideClickHandler>
        </nav>
      </div>
    </section>
  );
};

export default Header;

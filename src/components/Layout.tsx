import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import Brand from "./Brand";
import { siteConfig } from "../siteConfig";

const navItems = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/products", label: "Products" },
  { to: "/projects", label: "Projects" },
];

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="container nav-wrap">
          <Brand />
          <button
            ref={menuButtonRef}
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
          <nav id="primary-navigation" className={`primary-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} end={"end" in item} onClick={() => setMenuOpen(false)}>{item.label}</NavLink>
            ))}
            <Link className="nav-cta" to="/contact" onClick={() => setMenuOpen(false)}>
              Let&apos;s talk <ArrowUpRight size={15} />
            </Link>
          </nav>
        </div>
      </header>
      <main id="main-content" key={location.pathname}><Outlet /></main>
      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand">
            <Brand />
            <p>{siteConfig.description}</p>
          </div>
          <div className="footer-column">
            <span className="footer-label">Explore</span>
            <Link to="/about">About</Link>
            <Link to="/services">Services</Link>
            <Link to="/projects">Projects</Link>
          </div>
          <div className="footer-column">
            <span className="footer-label">Get in touch</span>
            <Link to="/contact">Contact us <ArrowUpRight size={14} /></Link>
            {siteConfig.email && <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>}
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} {siteConfig.name}</span>
          <span>Independent by design. Thoughtful by nature.</span>
        </div>
      </footer>
    </>
  );
}

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import gsap from "gsap";
import { Toaster } from "sonner";
import { ArrowUp, ArrowUpRight, Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { siteConfig } from "../siteConfig";

function Magnetic({ children }: { children: ReactNode }) {
  function move(event: PointerEvent<HTMLSpanElement>) {
    if (event.pointerType !== "mouse" || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    gsap.to(event.currentTarget.firstElementChild, { x: (event.clientX - box.left - box.width / 2) * .19, y: (event.clientY - box.top - box.height / 2) * .27, duration: .32, ease: "power3.out", overwrite: "auto" });
  }
  return <span className="magnetic" onPointerMove={move}
    onPointerLeave={(event) => gsap.to(event.currentTarget.firstElementChild, { x: 0, y: 0, duration: .54, ease: "elastic.out(1,.45)", overwrite: "auto" })}>
    {children}
  </span>;
}

function Mark() {
  return <Link className="studio-brand" to="/" aria-label="TEComm Software Solutions home">
    <img src="/tecomm-logo.svg" alt="TEComm Software Solutions" />
  </Link>;
}

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const menu = useRef<HTMLButtonElement>(null);
  const home = location.pathname === "/";
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => { setMenuOpen(false); }, [location.pathname, location.hash]);
  useEffect(() => {
    if (!menuOpen) return;
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") { setMenuOpen(false); menu.current?.focus(); }
    }
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [menuOpen]);
  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.slice(1);
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [location.hash, location.pathname]);

  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className="site-header" id="site-top"><div className="studio-container nav-wrap">
      <Mark />
      <nav id="primary-navigation" className={`primary-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
        <Magnetic>{home ? <a href="#capabilities" onClick={closeMenu}>Services</a> : <Link to="/#capabilities">Services</Link>}</Magnetic>
        <Magnetic>{home ? <a href="#work" onClick={closeMenu}>Work</a> : <Link to="/#work">Work</Link>}</Magnetic>
        <Magnetic>{home ? <a href="#process" onClick={closeMenu}>Process</a> : <Link to="/#process">Process</Link>}</Magnetic>
        <Magnetic><NavLink to="/about" onClick={closeMenu}>About</NavLink></Magnetic>
        <Magnetic><NavLink to="/contact" onClick={closeMenu}>Contact</NavLink></Magnetic>
      </nav>
      <div className="nav-extras">
        <Magnetic>{home ? <a className="studio-button prism-border nav-project" href="#brief">Start a Project <ArrowUpRight size={15} /></a> :
          <Link className="studio-button prism-border nav-project" to="/#brief">Start a Project <ArrowUpRight size={15} /></Link>}</Magnetic>
        <button ref={menu} type="button" className="menu-toggle" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
      </div>
    </div></header>
    <motion.main id="main-content" key={location.pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .22 }}><Outlet /></motion.main>
    <Toaster theme="light" position="bottom-right" />
    <footer className="studio-footer"><div className="studio-container">
      <div className="studio-footer-top"><div><Mark /><p>Software architecture, engineering, and digital product development.</p></div><nav aria-label="Company"><strong>Company</strong><Link to="/about">About</Link><Link to="/projects">Work</Link><Link to="/#process">Process</Link><Link to="/contact">Contact</Link></nav><nav aria-label="Services"><strong>Services</strong><Link to="/services">Web development</Link><Link to="/services">Mobile development</Link><Link to="/services">Backend engineering</Link><Link to="/services">Cloud & DevOps</Link><Link to="/services">Product engineering</Link></nav><nav aria-label="Connect"><strong>Connect</strong><a href={siteConfig.founder.github} target="_blank" rel="noreferrer">GitHub</a><a href={siteConfig.founder.linkedIn} target="_blank" rel="noreferrer">LinkedIn</a><a href={`mailto:${siteConfig.email}`}>Email</a></nav>
        <Magnetic><button type="button" className="studio-button prism-border back-top" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })}>Back to top <ArrowUp size={15} /></button></Magnetic>
      </div>
      <div className="footer-wordmark"><img src="/tecomm-logo.svg" alt="TEComm Software Solutions" /></div>
      <div className="studio-footer-bottom"><span>© {new Date().getFullYear()} {siteConfig.name}</span><span>Software architecture, engineering, and digital product development.</span></div>
    </div></footer>
  </>;
}

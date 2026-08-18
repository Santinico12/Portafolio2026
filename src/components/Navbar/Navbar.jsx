import { useState, useEffect } from 'react';
import { navLinks } from '../../data/portfolioData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks.map(link => document.getElementById(link.section)).filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach(s => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e, href, section) => {
    e.preventDefault();
    setIsOpen(false);
    setActiveSection(section);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={`nav-wrap ${scrolled ? 'scrolled' : ''}`} id="navWrap">
      <nav className="navbar">
        <a
          href="#inicio"
          className="nav-logo"
          onClick={(e) => handleNavClick(e, '#inicio', 'inicio')}
        >
          <span className="dot"></span>Santiago.dev
        </a>

        <button
          className={`nav-toggle ${isOpen ? 'open' : ''}`}
          id="navToggle"
          aria-label="Abrir menú"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`nav-links ${isOpen ? 'open' : ''}`} id="navLinks">
          {navLinks.map((link) => (
            <li key={link.section}>
              <a
                href={link.href}
                className={`nav-link ${activeSection === link.section ? 'active' : ''}`}
                data-section={link.section}
                onClick={(e) => handleNavClick(e, link.href, link.section)}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="nav-cta">
            <a
              href="#contacto"
              className="btn btn-primary"
              style={{ padding: '9px 18px' }}
              onClick={(e) => handleNavClick(e, '#contacto', 'contacto')}
            >
              contáctame
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
}

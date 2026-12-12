
import React, { useEffect, useState } from 'react';
import './NavBar.css';

const links = [
  'Home',
  'About',
  'Skills',
  'Education',
  'Experience',
  'Projects',
  'Resume'
];

const NavBar = ({ theme, toggleTheme }) => {
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.toLowerCase()))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-15% 0px -65% 0px',
        threshold: [0, 0.25, 0.5]
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">

      <a href="#home" className="logo" onClick={closeMenu}>
        <span>AD</span>
        <small>PORTFOLIO</small>
      </a>

      <div className={`nav-links ${menuOpen ? 'menu-open' : ''}`}>
        {links.map((link) => {
          const id = link.toLowerCase();

          return (
            <a
              key={link}
              href={`#${id}`}
              className={activeSection === id ? 'active' : ''}
              onClick={closeMenu}
            >
              {link}
            </a>
          );
        })}
      </div>

      <div className="nav-actions">
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

    </nav>
  );
};

export default NavBar;

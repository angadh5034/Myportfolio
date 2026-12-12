import { useState } from 'react';
import { MdDownload, MdMenu } from 'react-icons/md';
import './Navbar.css';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar({ onResumeDownload }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleToggleMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const handleCloseMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="site-header sticky-top">
      <div className="portfolio-container site-header-inner d-flex align-items-center justify-content-between gap-3">
        <a href="#home" className="brand-link d-flex align-items-center flex-shrink-0">
          <span className="brand-badge text-label-lg">AD</span>
          <span className="text-title-md">Angadh Dhole</span>
        </a>

        <nav aria-label="Primary navigation" className="desktop-nav d-none d-md-flex align-items-center">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="desktop-nav-link text-label-lg"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="d-flex align-items-center gap-2 gap-md-3 flex-shrink-0">
          <button
            type="button"
            onClick={onResumeDownload}
            className="nav-resume-btn text-label-lg flex-shrink-0"
          >
            <MdDownload className="d-none d-sm-inline-block nav-download-icon" aria-hidden="true" />
            <span>Resume Download</span>
          </button>

          <button
            id="mobile-menu-btn"
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
            onClick={handleToggleMenu}
            className="mobile-menu-btn d-md-none"
          >
            <MdMenu size={20} aria-hidden="true" />
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div id="mobile-nav" className="mobile-nav-drawer d-md-none">
          <nav className="d-flex flex-column gap-2" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleCloseMenu}
                className="mobile-nav-link text-label-lg"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

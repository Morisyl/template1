import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import siteData from '../data/data.json';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const router = useRouter();

  // Extract site config from our JSON CDN
  const { logoText, nav } = siteData.site;

  // Handle scroll effect for sticky header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when a link is clicked
  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container header-content">
        {/* Logo */}
        <Link href="/" className="logo" onClick={closeMenu}>
          {logoText}
        </Link>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          {nav.map((link, index) => (
            <Link 
              key={index} 
              href={link.href}
              className={`nav-link ${router.pathname === link.href ? 'active' : ''}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Hamburger Button */}
        <button 
          className={`hamburger ${isMobileMenuOpen ? 'open' : ''}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Navigation Dropdown */}
      <nav className={`mobile-nav ${isMobileMenuOpen ? 'open' : ''}`}>
        {nav.map((link, index) => (
          <Link 
            key={index} 
            href={link.href}
            className={`mobile-link ${router.pathname === link.href ? 'active' : ''}`}
            onClick={closeMenu}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
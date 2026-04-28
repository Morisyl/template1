import Link from 'next/link';
import siteData from '../data/data.json';

export default function Footer() {
  // Extract footer-specific data from the JSON CDN
  const { 
    logoText, 
    closingPitch, 
    contact, 
    nav, 
    endPageGraphicUrl, 
    footerTagline 
  } = siteData.site;

  return (
    <footer id="contact" className="footer">
      <div className="container">
        
        {/* End Page Graphic Placeholder */}
        <div className="end-page-graphic fade-up">
          <img src={endPageGraphicUrl} alt="End of page graphic" loading="lazy" />
        </div>

        {/* Footer Content Grid */}
        <div className="footer-grid fade-up">
          
          {/* Column 1: Logo & Pitch */}
          <div className="footer-col brand-col">
            <Link href="/" className="footer-logo">
              {logoText}
            </Link>
            <p className="footer-pitch">{closingPitch}</p>
            <p className="footer-tagline">{footerTagline}</p>
          </div>

          {/* Column 2: Contact Information */}
          <div className="footer-col contact-col">
            <h3>Get in Touch</h3>
            <ul className="contact-list">
              <li>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
              <li>
                <a href={`tel:${contact.phone.replace(/[^0-9+]/g, '')}`}>{contact.phone}</a>
              </li>
              <li>
                <span>{contact.address}</span>
              </li>
            </ul>
          </div>

          {/* Column 3: Navigation Instructions */}
          <div className="footer-col nav-col">
            <h3>Quick Links</h3>
            <nav className="footer-nav">
              {nav.map((link, index) => (
                <Link key={index} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
          
        </div>
        
        {/* Simple Copyright Bottom Bar */}
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} {logoText}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
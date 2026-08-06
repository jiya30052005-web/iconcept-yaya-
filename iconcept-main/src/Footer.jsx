import React from 'react';
import { MessageCircle, ArrowUp } from 'lucide-react';
import footerBanner from './assets/footer_banner_new.jpg';
import FooterBrandSignature from './FooterBrandSignature';

const LOGO_URL = 'https://iconceptinteriors.com/wp-content/uploads/2025/06/iConcept-Logo-300x133.png';

export const Footer = ({ onNavigate, onOpenModal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (e, page, sectionId) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(page, sectionId);
    } else {
      if (sectionId) {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      {/* ══ PRE-FOOTER BANNER WITH GRADIENT MASK & CENTERED LOGO OVERLAY ══ */}
      <div className="footer-banner-section" onClick={onOpenModal}>
        <img
          src={footerBanner}
          alt="iConcept Interiors Studio"
          className="footer-banner-img"
        />
        <div className="footer-banner-mask"></div>
        <div className="footer-banner-center-content">
          <img src={LOGO_URL} alt="iConcept Interiors Logo" className="footer-banner-logo" />
        </div>
      </div>

      {/* ══ MAIN FOOTER ══ */}
      <footer id="contacts" className="site-footer">
        <div className="site-footer__inner">
          
          {/* ── COLUMN 1: BRAND ── */}
          <div className="footer-brand-col">
            <h3 className="footer-brand-title">iConcept Interiors</h3>
            <p className="footer-brand-tagline">
              We transform your vision into beautifully crafted spaces — interior design that inspires, functions beautifully, and reflects your personality.
            </p>
            <div className="footer-btn-wrapper">
              <button 
                type="button" 
                className="footer-get-design-btn" 
                onClick={onOpenModal}
              >
                GET YOUR DESIGN <span className="btn-arrow">→</span>
              </button>
            </div>
          </div>

          {/* ── COLUMN 2: THE STUDIO ── */}
          <div className="footer-nav-col">
            <h5 className="footer-col-heading">
              <span className="footer-pipe">|</span> THE STUDIO
            </h5>
            <ul className="footer-nav-list">
              <li>
                <a href="#about" onClick={(e) => handleNavClick(e, 'about')}>
                  About
                </a>
              </li>
              <li>
                <a href="#portfolio" onClick={(e) => handleNavClick(e, 'home', 'portfolio')}>
                  Projects
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleNavClick(e, 'home', 'services')}>
                  Our Services
                </a>
              </li>
              <li>
                <a href="#faq" onClick={(e) => handleNavClick(e, 'home', 'services')}>
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* ── COLUMN 3: CLIENT SERVICES ── */}
          <div className="footer-nav-col">
            <h5 className="footer-col-heading">
              <span className="footer-pipe">|</span> CLIENT SERVICES
            </h5>
            <ul className="footer-nav-list">
              <li>
                <a href="#contacts" onClick={(e) => handleNavClick(e, 'contacts')}>
                  Interior Consultation
                </a>
              </li>
              <li>
                <a href="#contacts" onClick={(e) => handleNavClick(e, 'contacts')}>
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#contacts" onClick={(e) => handleNavClick(e, 'contacts')}>
                  Our Location
                </a>
              </li>
              <li>
                <a href="#privacy" onClick={(e) => handleNavClick(e, 'home')}>
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#terms" onClick={(e) => handleNavClick(e, 'home')}>
                  Terms &amp; Conditions
                </a>
              </li>
            </ul>
          </div>

          {/* ── COLUMN 4: STUDIO HQ & SOCIALS ── */}
          <div className="footer-hq-col">
            <h5 className="footer-col-heading">
              <span className="footer-pipe">|</span> STUDIO HQ
            </h5>
            <div className="footer-hq-address">
              165, Dronacharya Nagar,<br />
              Trimurti Nagar,<br />
              Nagpur – 440022
            </div>
            
            <div className="footer-hq-contact-links">
              <a href="tel:+919021703030" className="footer-hq-gold-link">
                +91 9021703030
              </a>
              <a href="mailto:sa@iconceptinteriors.com" className="footer-hq-gold-link">
                sa@iconceptinteriors.com
              </a>
            </div>

            {/* CONNECT WITH US */}
            <h5 className="footer-col-heading footer-connect-heading">
              <span className="footer-pipe">|</span> CONNECT WITH US
            </h5>
            <div className="footer-social-icons-row">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="footer-social-icon-circle" title="Instagram">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="footer-social-icon-circle" title="Facebook">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="footer-social-icon-circle" title="LinkedIn">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" className="footer-social-icon-circle" title="Pinterest">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.08 3.16 9.42 7.63 11.17-.11-.95-.2-2.41.04-3.45.22-.94 1.42-6.02 1.42-6.02s-.36-.72-.36-1.78c0-1.67.97-2.92 2.17-2.92 1.02 0 1.52.77 1.52 1.69 0 1.03-.66 2.57-1 3.99-.28 1.19.6 2.16 1.77 2.16 2.13 0 3.77-2.25 3.77-5.49 0-2.87-2.06-4.88-5.01-4.88-3.41 0-5.42 2.56-5.42 5.2 0 1.03.4 2.13.9 2.74.1.12.11.23.08.35-.09.38-.3.1.22-.34 1.39-.06.23-.2.31-.44.22-1.66-.77-2.7-3.21-2.7-5.17 0-4.2 3.06-8.07 8.81-8.07 4.63 0 8.23 3.3 8.23 7.71 0 4.6-2.9 8.3-6.93 8.3-1.35 0-2.62-.7-3.06-1.54l-.83 3.17c-.3 1.16-1.12 2.61-1.67 3.49C9.7 23.82 10.83 24 12 24c6.63 0 12-5.37 12-12S18.63 0 12 0z"/>
                </svg>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="footer-social-icon-circle" title="YouTube">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
              <a href="https://wa.me/919021703030" target="_blank" rel="noopener noreferrer" className="footer-social-icon-circle" title="WhatsApp">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                </svg>
              </a>
            </div>
          </div>

        </div>

        {/* ── FOUNDER BRAND SIGNATURE (GSAP ANIMATED REVEAL) ── */}
        <FooterBrandSignature />

        {/* ── BOTTOM TEXTS (ABOVE THE LINE) ── */}
        <div className="footer-bottom">
          <p className="footer-bottom-copy">
            © {new Date().getFullYear()} iConcept Interiors. All Rights Reserved.
          </p>
          <p className="footer-bottom-craft">
            Luxury Interior Design Studio
          </p>
        </div>

        {/* ── DIVIDER LINE WITH CENTERED DOT (VERY BOTTOM) ── */}
        <div className="footer-rule">
          <div className="footer-rule-line"></div>
          <div className="footer-rule-diamond">•</div>
          <div className="footer-rule-line"></div>
        </div>
      </footer>

      {/* Floating Action Buttons (Right Side Stack) */}
      <div className="floating-actions-stack-right">
        <a
          href="https://wa.me/919021703030"
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-float-btn"
          title="Chat on WhatsApp"
        >
          <MessageCircle size={22} />
        </a>

        <button
          className="scroll-top-float-btn"
          onClick={scrollToTop}
          title="Scroll to Top"
        >
          <ArrowUp size={18} />
        </button>
      </div>
    </>
  );
};

export default Footer;

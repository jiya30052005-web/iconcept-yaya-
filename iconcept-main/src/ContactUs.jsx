import React, { useState } from 'react';
import sameerAgrawalImg from './assets/sameer_agrawal.jpg';
import heroBannerUserPhoto from './assets/hero_banner_user_photo.png';
import Footer from './Footer';

import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  MessageCircle, 
  Sparkles, 
  ArrowUpRight, 
  ChevronRight, 
  Menu, 
  X,
  Star
} from 'lucide-react';

const LOGO_IMG = 'https://iconceptinteriors.com/wp-content/uploads/2025/06/iConcept-Logo-300x133.png';

export default function ContactUs({ onNavigate }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [activeService, setActiveService] = useState('Commercial Interior Design');
  const [formValues, setFormValues] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormValues({
        name: '',
        phone: '',
        email: '',
        message: ''
      });
    }, 4500);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="pro-contact-root">
      
      {/* HERO BANNER MATCHING IMAGE 2 EXACTLY */}
      <section 
        className="pro-hero-banner-new"
        style={{ backgroundImage: `url(${heroBannerUserPhoto})` }}
      >
        {/* Header embedded over background photo */}
        <header className="pro-hero-nav">
          <a href="#home" onClick={(e) => { e.preventDefault(); onNavigate('home'); }}>
            <img src={LOGO_IMG} alt="iConcept Interiors Logo" className="pro-brand-logo-img" />
          </a>

          <ul className={`pro-nav-menu ${mobileMenuOpen ? 'mobile-active' : ''}`}>
            {mobileMenuOpen && (
              <button className="mobile-menu-close-btn" onClick={() => setMobileMenuOpen(false)}>
                <X size={28} color="#FFFFFF" />
              </button>
            )}
            <li>
              <a href="#home" className="pro-nav-link" onClick={(e) => { e.preventDefault(); setMobileMenuOpen(false); onNavigate('home'); }}>
                HOME
              </a>
            </li>
            <li>
              <a href="#about" className="pro-nav-link" onClick={(e) => { e.preventDefault(); setMobileMenuOpen(false); onNavigate('about'); }}>
                ABOUT US
              </a>
            </li>
            <li>
              <a href="#services" className="pro-nav-link" onClick={(e) => { e.preventDefault(); setMobileMenuOpen(false); onNavigate('home', 'services'); }}>
                OUR SERVICES
              </a>
            </li>
            <li>
              <a href="#portfolio" className="pro-nav-link" onClick={(e) => { e.preventDefault(); setMobileMenuOpen(false); onNavigate('home', 'portfolio'); }}>
                PROJECT GALLERY
              </a>
            </li>
            <li>
              <a href="#contacts" className="pro-nav-link active" onClick={(e) => { e.preventDefault(); setMobileMenuOpen(false); scrollToTop(); }}>
                CONTACT US
              </a>
            </li>
          </ul>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button className="pro-cta-btn-pill" onClick={() => scrollToTop()}>
              <span>GET YOUR DESIGN</span>
              <ChevronRight size={14} />
            </button>
            <button className="hero-mobile-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} title="Toggle Navigation Menu">
              {mobileMenuOpen ? <X size={22} color="#FFFFFF" /> : <Menu size={22} color="#FFFFFF" />}
            </button>
          </div>
        </header>

        <div className="pro-hero-overlay-clean"></div>

        <div className="pro-hero-center-content">
          <h1 className="pro-hero-main-heading">CONTACT US</h1>
          <p className="pro-hero-sub-location">ICONCEPT INTERIORS • NAGPUR HQ</p>
        </div>
      </section>

      {/* 3. STRUCTURED 2-COLUMN LAYOUT */}
      <main className="pro-main-wrapper">
        <div className="pro-main-grid">

          {/* LEFT COLUMN: STRUCTURED DARK STUDIO HQ CARD */}
          <div className="pro-studio-card">
            <div>
              <div className="pro-card-tag">
                <span className="gold-diamond">◆</span>
                <span>FLAGSHIP STUDIO</span>
              </div>
              <h2 className="pro-card-title">Nagpur Studio</h2>
              <p className="pro-card-sub">Private consultations by appointment.</p>
            </div>

            <div className="pro-divider"></div>

            {/* QUICK CONTACT MATRIX */}
            <div className="pro-contact-matrix">
              
              {/* Address */}
              <div className="pro-matrix-row">
                <div className="pro-icon-box"><MapPin size={18} /></div>
                <div>
                  <span className="pro-matrix-label">STUDIO ADDRESS</span>
                  <p className="pro-matrix-val">
                    165, Dronacharya Nagar, Trimurti Nagar, <br />
                    Nagpur, MH — 440022
                  </p>
                  <a 
                    href="https://maps.google.com/?q=165+Dronacharya+Nagar+Trimurti+Nagar+Nagpur+440022" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="pro-maps-link"
                  >
                    <span>Google Maps Directions</span>
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>

              {/* Phone & WhatsApp */}
              <div className="pro-matrix-row">
                <div className="pro-icon-box"><Phone size={18} /></div>
                <div>
                  <span className="pro-matrix-label">DIRECT PHONE</span>
                  <a href="tel:+919021703030" className="pro-phone-num">+91 90217 03030</a>
                  <a 
                    href="https://wa.me/919021703030?text=Hello%20iConcept%20Interiors,%20I%20want%20to%20discuss%20a%20new%20interior%20project." 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="pro-wa-link"
                  >
                    <MessageCircle size={13} />
                    <span>WhatsApp Direct</span>
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="pro-matrix-row">
                <div className="pro-icon-box"><Mail size={18} /></div>
                <div>
                  <span className="pro-matrix-label">OFFICIAL EMAIL</span>
                  <a href="mailto:sa@iconceptinteriors.com" className="pro-email-address">sa@iconceptinteriors.com</a>
                </div>
              </div>

              {/* Hours */}
              <div className="pro-matrix-row">
                <div className="pro-icon-box"><Clock size={18} /></div>
                <div>
                  <span className="pro-matrix-label">STUDIO HOURS</span>
                  <p className="pro-matrix-val">Mon — Fri: 10:00 AM – 6:30 PM IST</p>
                  <p className="pro-matrix-val">Sat: 10:00 AM – 4:00 PM IST</p>
                </div>
              </div>

            </div>

            <div className="pro-divider"></div>

            {/* ARCHITECT FOOTER BADGE */}
            <div className="pro-architect-bar">
              <img 
                src={sameerAgrawalImg} 
                alt="Sameer Agrawal — Principal Architect" 
                className="pro-avatar" 
              />
              <div>
                <span className="pro-arch-name">Sameer Agrawal</span>
                <span className="pro-arch-role">Founder & Principal Architect</span>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: STRUCTURED LIGHT CONSULTATION FORM */}
          <div className="pro-form-card">
            
            <div className="pro-form-head">
              <span className="pro-form-tag">PRIVATE CONSULTATION</span>
              <h3 className="pro-form-h3">Request A Consultation</h3>
              <p className="pro-form-p">Fill in your requirements below for a custom design estimate.</p>
            </div>

            {submitted ? (
              <div className="pro-success-card">
                <CheckCircle2 size={50} className="gold-sparkle" />
                <h4 className="pro-success-h4">Inquiry Received</h4>
                <p className="pro-success-p">
                  Thank you, <strong>{formValues.name}</strong>. Sameer Agrawal and team will get back to you within 24 hours regarding <strong>{activeService}</strong>.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="pro-form-fields">
                
                {/* SERVICE TYPE (COMPACT DROPDOWN SELECT MENU) */}
                <div className="pro-field-group">
                  <label className="pro-label" htmlFor="serviceSelect">SELECT SERVICE TYPE *</label>
                  <select 
                    id="serviceSelect"
                    className="pro-select-input"
                    value={activeService}
                    onChange={e => setActiveService(e.target.value)}
                  >
                    <option value="Commercial Interior Design">Commercial Interior Design</option>
                    <option value="Residential Interior Design">Residential Interior Design</option>
                    <option value="Hospitality Interior Design">Hospitality Interior Design</option>
                    <option value="Industrial Area Interior Design">Industrial Area Interior Design</option>
                    <option value="Renovation and Remodeling">Renovation and Remodeling</option>
                  </select>
                </div>

                {/* YOUR NAME */}
                <div className="pro-field-group">
                  <label className="pro-label">YOUR NAME *</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="Full Name" 
                    className="pro-input"
                    value={formValues.name}
                    onChange={e => setFormValues({ ...formValues, name: e.target.value })}
                  />
                </div>

                {/* PHONE NO. & EMAIL ADDRESS */}
                <div className="pro-field-row">
                  <div className="pro-field-group">
                    <label className="pro-label">PHONE NO. *</label>
                    <input 
                      type="tel" 
                      required 
                      placeholder="+91 Phone Number" 
                      className="pro-input"
                      value={formValues.phone}
                      onChange={e => setFormValues({ ...formValues, phone: e.target.value })}
                    />
                  </div>

                  <div className="pro-field-group">
                    <label className="pro-label">EMAIL ADDRESS *</label>
                    <input 
                      type="email" 
                      required 
                      placeholder="Email Address" 
                      className="pro-input"
                      value={formValues.email}
                      onChange={e => setFormValues({ ...formValues, email: e.target.value })}
                    />
                  </div>
                </div>

                {/* CITY & LOCATION */}
<div className="pro-field-row">
  <div className="pro-field-group">
    <label className="pro-label">CITY *</label>
    <input
      type="text"
      required
      placeholder="Enter Your City"
      className="pro-input"
      value={formValues.city}
      onChange={e =>
        setFormValues({
          ...formValues,
          city: e.target.value
        })
      }
    />
  </div>

  <div className="pro-field-group">
    <label className="pro-label">LOCATION / AREA *</label>
    <input
      type="text"
      required
      placeholder="Area / Locality"
      className="pro-input"
      value={formValues.location}
      onChange={e =>
        setFormValues({
          ...formValues,
          location: e.target.value
        })
      }
    />
  </div>
</div>

                {/* YOUR MESSAGE */}
                <div className="pro-field-group">
                  <label className="pro-label">YOUR MESSAGE</label>
                  <textarea 
                    rows={4}
                    placeholder="Project location, area (sq.ft), timeline or key preferences..." 
                    className="pro-textarea"
                    value={formValues.message}
                    onChange={e => setFormValues({ ...formValues, message: e.target.value })}
                  />
                </div>

                {/* SUBMIT BUTTON */}
                <button type="submit" className="pro-submit-btn">
                  <span>SUBMIT CONSULTATION INQUIRY</span>
                  <ArrowUpRight size={16} />
                </button>

                <p className="pro-confidential-tag">
                  <Sparkles size={12} className="gold-sparkle" />
                  <span>Strict professional confidentiality guaranteed.</span>
                </p>

              </form>
            )}

          </div>

        </div>
      </main>

      {/* 4. GOOGLE MAP SECTION */}
      <section className="pro-map-section">
        <div className="pro-map-container">
          
          <div className="pro-map-header">
            <div className="pro-card-tag" style={{ margin: 0 }}>
              <span className="gold-diamond">◆</span>
              <span>STUDIO LOCATION</span>
            </div>
            <h3 className="pro-map-title">Visit Our Flagship Nagpur Studio</h3>
          </div>

          <div className="pro-map-frame">
            <iframe 
              title="iConcept Interiors Studio Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.493863481234!2d79.0435!3d21.1324!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x34150f%3A0x0!2siConcept+Interiors+by+Sameer+Agrawal!5e0!3m2!1sen!2sin!4v1700000000000" 
              width="100%" 
              height="420" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>

            <div className="pro-map-overlay-card">
              <span className="pro-card-tag">FLAGSHIP STUDIO</span>
              <h4 className="pro-map-name">iConcept Interiors</h4>
              <p className="pro-map-addr">
                165, Dronacharya Nagar, Trimurti Nagar, Nagpur, MH 440022
              </p>
              <a 
                href="https://maps.google.com/?q=165+Dronacharya+Nagar+Trimurti+Nagar+Nagpur+440022" 
                target="_blank" 
                rel="noopener noreferrer"
                className="pro-map-btn"
              >
                <span>GET DIRECTIONS</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* ══ SITE FOOTER ══ */}
      <Footer onNavigate={onNavigate} />

    </div>
  );
}

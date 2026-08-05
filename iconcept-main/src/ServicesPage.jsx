import React, { useState, useEffect } from 'react';
import footerBanner from './assets/footer_banner_new.jpg';
import FooterBrandSignature from './FooterBrandSignature';
import { 
  ChevronRight, 
  X, 
  Menu, 
  Phone, 
  Mail, 
  MapPin, 
  ThumbsUp, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight,
  Palette,
  Building2,
  Home,
  Layers,
  Trees,
  Hammer,
  Star
} from 'lucide-react';

const LOGO_IMG = 'https://iconceptinteriors.com/wp-content/uploads/2025/06/iConcept-Logo-300x133.png';

export const ALL_SERVICES_DATA = [
  {
    id: 'consultation',
    num: '01',
    title: 'Interior Design Consultation',
    icon: Palette,
    headline: 'Personalized Expert Guidance & Conceptual Styling',
    subtitle: 'Our interior design consultation services provide personalized expert guidance to conceptualize your vision, select material palettes, plan space layouts, and create tailored moodboards for your dream space.',
    heroImg: 'https://iconceptinteriors.com/wp-content/uploads/2025/08/1.jpg',
    benefits: [
      {
        num: '01',
        title: 'Personalized Space',
        desc: 'A tailored consultation reflecting your personality, style, and functional needs.'
      },
      {
        num: '02',
        title: 'Material & Palette Selection',
        desc: 'Expert assistance in choosing marbles, veneers, fabrics, and color schemes.'
      },
      {
        num: '03',
        title: 'Enhanced Aesthetics',
        desc: 'Thoughtfully curated design direction to elevate overall interior mood and elegance.'
      },
      {
        num: '04',
        title: 'Budget & Execution Planning',
        desc: 'Strategic advice to maximize your budget and avoid costly construction mistakes.'
      }
    ],
    showcaseImgs: [
      'https://iconceptinteriors.com/wp-content/uploads/2025/08/1.jpg',
      'https://iconceptinteriors.com/wp-content/uploads/2025/08/2-1.jpg'
    ],
    whyChooseUs: [
      { title: 'Expertise', text: 'Our senior design consultants bring years of spatial planning experience.' },
      { title: 'Personalized Service', text: 'We take the time to deeply understand your lifestyle and aesthetic vision.' },
      { title: 'Attention to Detail', text: 'We meticulously plan and execute every project to ensure perfection.' }
    ],
    deliverablesTitle: 'Our Interior Design Consultation Services Include',
    deliverables: [
      { title: '1-on-1 Concept & Visioning Session', desc: 'In-depth discussion to map out your functional requirements and aesthetic preferences.' },
      { title: 'Color & Material Palette Curation', desc: 'Expert selection of stones, woods, metal finishes, and textiles.' },
      { title: 'Spatial Optimization Advice', desc: 'Layout recommendations to maximize spatial flow and natural light.' },
      { title: 'Budget & Scope Strategy', desc: 'Clear roadmap for execution, timeline, and material procurement.' }
    ]
  },
  {
    id: 'commercial',
    num: '02',
    title: 'Commercial Interior Design',
    icon: Building2,
    headline: 'Designing Spaces That Drive Business Success',
    subtitle: "Our commercial interior design services create functional, stylish, and sustainable spaces that enhance your brand's image and support your business goals. From concept to completion, our expert designers work closely with you to understand your unique needs and preferences.",
    heroImg: 'https://iconceptinteriors.com/wp-content/uploads/2025/08/2-1.jpg',
    benefits: [
      {
        num: '01',
        title: 'Enhanced Brand Image',
        desc: "A well-designed space reflects your brand's values and personality."
      },
      {
        num: '02',
        title: 'Increased Productivity',
        desc: 'A functional and comfortable workspace boosts employee productivity and morale.'
      },
      {
        num: '03',
        title: 'Improved Customer Experience',
        desc: 'A well-designed space can increase customer satisfaction and loyalty.'
      },
      {
        num: '04',
        title: 'Increased Property Value',
        desc: 'A beautifully designed space can increase your property’s value and appeal to potential tenants or buyers.'
      }
    ],
    showcaseImgs: [
      'https://iconceptinteriors.com/wp-content/uploads/2025/08/3-1.jpg',
      'https://iconceptinteriors.com/wp-content/uploads/2025/08/1-1.jpg'
    ],
    whyChooseUs: [
      { title: 'Expertise', text: 'Our team has extensive experience in commercial interior design.' },
      { title: 'Creativity', text: 'We think outside the box to provide innovative and practical solutions.' },
      { title: 'Attention to Detail', text: 'We meticulously plan and execute every project to ensure perfection.' }
    ],
    deliverablesTitle: 'Our Commercial Interior Design Services Include',
    deliverables: [
      { title: 'Office Design', desc: 'We Create Productive And Inspiring Workspaces That Foster Collaboration, Creativity, And Employee Well-Being.' },
      { title: 'Retail Design', desc: 'Our Team Designs Engaging And Immersive Retail Environments That Drive Sales And Enhance Customer Experience.' },
      { title: 'Restaurant And Bar Design', desc: 'We Craft Unique And Inviting Spaces That Reflect Your Brand’s Personality And Style.' },
      { title: 'Healthcare Design', desc: 'Our Designers Create Healing And Calming Environments That Promote Patient Comfort And Well-Being.' }
    ]
  },
  {
    id: 'residential',
    num: '03',
    title: 'Residential Interior Design',
    icon: Home,
    headline: 'Transforming Homes, Transforming Lives',
    subtitle: 'Our residential interior design services are dedicated to creating beautiful, functional, and personalized spaces that reflect your unique style and meet your specific needs. From luxurious homes to cozy apartments, our expert designers work closely with you to bring your vision to life.',
    heroImg: 'https://iconceptinteriors.com/wp-content/uploads/2025/08/2.jpg',
    benefits: [
      {
        num: '01',
        title: 'Personalized Space',
        desc: 'A home that reflects your personality, style, and needs.'
      },
      {
        num: '02',
        title: 'Increased Functionality',
        desc: 'A well-designed space that improves your quality of life.'
      },
      {
        num: '03',
        title: 'Enhanced Aesthetics',
        desc: 'A beautifully designed home that boosts your mood and sense of pride.'
      },
      {
        num: '04',
        title: 'Increased Property Value',
        desc: 'A well-designed home can increase its value and appeal to potential buyers.'
      }
    ],
    showcaseImgs: [
      'https://iconceptinteriors.com/wp-content/uploads/2025/08/2.jpg',
      'https://iconceptinteriors.com/wp-content/uploads/2025/06/2.jpg'
    ],
    whyChooseUs: [
      { title: 'Expertise', text: 'Our designers have extensive experience in residential interior design.' },
      { title: 'Personalized Service', text: 'We take the time to understand your unique needs and preferences.' },
      { title: 'Creativity', text: 'We think outside the box to provide innovative and practical solutions.' },
      { title: 'Attention to Detail', text: 'We meticulously plan and execute every project to ensure perfection.' }
    ],
    deliverablesTitle: 'Our Residential Interior Design Services Include',
    deliverables: [
      { title: 'Space Planning', desc: 'We Optimize Your Space To Improve Flow, Functionality, And Livability.' },
      { title: 'Color Consultation', desc: 'Our Designers Help You Select A Color Palette That Reflects Your Style And Complements Your Space.' },
      { title: 'Furniture Selection', desc: 'We Recommend Furniture Pieces That Fit Your Budget, Style, And Needs.' },
      { title: 'Custom Design Solutions', desc: 'Our Team Creates Custom Design Solutions Tailored To Your Unique Needs And Preferences.' },
      { title: 'Project Management', desc: 'We Oversee The Implementation Of Your Design Plan, Ensuring A Smooth And Stress-Free Process.' }
    ]
  },
  {
    id: 'layouts',
    num: '04',
    title: 'Interior 2D/3D Layouts',
    icon: Layers,
    headline: 'From Concept To Reality, In Stunning Detail',
    subtitle: "Our interior 2D/3D design services empower you to visualize and experience your dream space before it's built. With expertise in crafting bespoke designs, we bring your vision to life with precision and creativity.",
    additionalPara: 'Our team of experts combines technical skill with creative flair to craft bespoke designs that reflect your style and personality, ensuring your vision is brought to life with accuracy and precision.',
    heroImg: 'https://iconceptinteriors.com/wp-content/uploads/2025/08/3-1.jpg',
    benefits: [
      {
        num: '01',
        title: 'Enhanced Visualization',
        desc: 'Clearly see your design ideas and make informed decisions.'
      },
      {
        num: '02',
        title: 'Improved Communication',
        desc: 'Effectively convey your vision to architects, contractors, and stakeholders.'
      },
      {
        num: '03',
        title: 'Increased Accuracy',
        desc: 'Minimize errors and ensure precise execution of your design.'
      },
      {
        num: '04',
        title: 'Time and Cost Savings',
        desc: 'Identify potential issues and make changes before construction begins.'
      }
    ],
    showcaseImgs: [
      'https://iconceptinteriors.com/wp-content/uploads/2025/08/3-1.jpg',
      'https://iconceptinteriors.com/wp-content/uploads/2025/08/1.jpg'
    ],
    whyChooseUs: [
      { title: 'Expertise', text: 'Our team has extensive experience in interior design and visualization.' },
      { title: 'Creativity', text: 'We push boundaries to bring innovative and functional designs to life.' },
      { title: 'Attention to Detail', text: 'We ensure every aspect of your design is meticulously crafted.' }
    ],
    deliverablesTitle: 'Benefits Of Our 2D/3D Design Services',
    deliverables: [
      { title: 'Enhanced Visualization', desc: 'Clearly See Your Design Ideas And Make Informed Decisions.' },
      { title: 'Improved Communication', desc: 'Effectively Convey Your Vision To Architects, Contractors, And Stakeholders.' },
      { title: 'Increased Accuracy', desc: 'Minimize Errors And Ensure Precise Execution Of Your Design.' },
      { title: 'Time And Cost Savings', desc: 'Identify Potential Issues And Make Changes Before Construction Begins.' }
    ]
  },
  {
    id: 'outdoor',
    num: '05',
    title: 'Outdoor & Landscape Design',
    icon: Trees,
    headline: 'Harmonizing Nature With Luxury Architecture',
    subtitle: 'Functional outdoor living areas, green terraces, sky balconies, and garden landscapes that blend nature seamlessly with interior architecture.',
    heroImg: 'https://iconceptinteriors.com/wp-content/uploads/2025/08/4.jpg',
    benefits: [
      {
        num: '01',
        title: 'Extended Living Space',
        desc: 'Seamless connection between indoor luxury and outdoor relaxation.'
      },
      {
        num: '02',
        title: 'Biophilic Elegance',
        desc: 'Lush greenery and natural elements that improve well-being.'
      },
      {
        num: '03',
        title: 'Weather-Resilient Design',
        desc: 'Durable outdoor furniture, motorized pergolas, and landscape lighting.'
      },
      {
        num: '04',
        title: 'Increased Property Appeal',
        desc: 'Verdant rooftop and balcony spaces that command premium value.'
      }
    ],
    showcaseImgs: [
      'https://iconceptinteriors.com/wp-content/uploads/2025/08/4.jpg',
      'https://iconceptinteriors.com/wp-content/uploads/2025/06/3.jpg'
    ],
    whyChooseUs: [
      { title: 'Landscape Expertise', text: 'Specialized knowledge in terrace loading, irrigation, and weather-proof materials.' },
      { title: 'Seamless Integration', text: 'Blending outdoor aesthetics effortlessly with your overall home theme.' },
      { title: 'Turnkey Execution', text: 'From planting & decking to outdoor mood lighting installation.' }
    ],
    deliverablesTitle: 'Our Outdoor & Landscape Services Include',
    deliverables: [
      { title: 'Terrace & Balcony Landscaping', desc: 'Transforming urban balconies into verdant sky sanctuaries.' },
      { title: 'Custom Outdoor Lounges', desc: 'Weather-proof seating, fire pits, and motorized shade pergolas.' },
      { title: 'Vertical Gardens & Planter Layouts', desc: 'Automated drip irrigation and low-maintenance lush greenery.' },
      { title: 'Architectural Outdoor Lighting', desc: 'Ambient LED strip lighting and mood-enhancing garden fixtures.' }
    ]
  },
  {
    id: 'renovation',
    num: '06',
    title: 'Renovation And Remodeling',
    icon: Hammer,
    headline: 'Complete Transformations, Elevated Living',
    subtitle: 'Complete space transformations, structural redesigns, and luxury remodeling to give existing properties a brand-new elevated identity.',
    heroImg: 'https://iconceptinteriors.com/wp-content/uploads/2025/08/3.jpg',
    benefits: [
      {
        num: '01',
        title: 'Increased Property Value',
        desc: 'A well-designed renovation can significantly increase your property’s value.'
      },
      {
        num: '02',
        title: 'Improved Functionality',
        desc: 'A functional space that meets your needs can improve your quality of life.'
      },
      {
        num: '03',
        title: 'Enhanced Aesthetics',
        desc: 'A beautifully designed space can boost your mood and create a sense of pride.'
      },
      {
        num: '04',
        title: 'Energy Efficiency',
        desc: 'Modern materials and designs can help reduce energy costs and minimize your environmental footprint.'
      }
    ],
    showcaseImgs: [
      'https://iconceptinteriors.com/wp-content/uploads/2025/08/3.jpg',
      'https://iconceptinteriors.com/wp-content/uploads/2025/08/2.jpg'
    ],
    whyChooseUs: [
      { title: 'Expertise', text: 'Our team has extensive experience in renovation and remodeling.' },
      { title: 'Attention to Detail', text: 'We meticulously plan and execute every project to ensure perfection.' },
      { title: 'Communication', text: 'We keep you informed throughout the process, ensuring your needs are met.' }
    ],
    deliverablesTitle: 'Our Renovation And Remodeling Services',
    deliverables: [
      { title: 'Space Planning And Design', desc: 'We Work With You To Create A Custom Design That Suits Your Needs And Style.' },
      { title: 'Structural Renovations', desc: 'From Tearing Down Walls To Adding Extensions, We Handle All Structural Work With Precision And Care.' },
      { title: 'Kitchen And Bathroom Remodeling', desc: 'We Design And Build Functional And Beautiful Kitchens And Bathrooms That Meet Your Needs And Exceed Your Expectations.' },
      { title: 'Flooring, Lighting, And Finishing', desc: 'We Select And Install The Perfect Materials To Complete Your Space.' }
    ]
  }
];

export default function ServicesPage({ onNavigate, onOpenModal, initialServiceIndex = 0 }) {
  const [activeIdx, setActiveIdx] = useState(initialServiceIndex);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeIdx]);

  const currentService = ALL_SERVICES_DATA[activeIdx] || ALL_SERVICES_DATA[0];

  return (
    <div className="open-services-page-root">
      
      {/* ══ CLEAN LIGHT LUXURY HEADER ══ */}
      <header className="open-page-header">
        <a href="#home" onClick={(e) => { e.preventDefault(); onNavigate('home'); }}>
          <img src={LOGO_IMG} alt="iConcept Interiors Logo" className="open-brand-logo-img" />
        </a>

        <ul className={`open-nav-menu ${mobileMenuOpen ? 'mobile-active' : ''}`}>
          {mobileMenuOpen && (
            <button className="mobile-menu-close-btn" onClick={() => setMobileMenuOpen(false)}>
              <X size={28} color="#34150F" />
            </button>
          )}
          <li>
            <a href="#home" className="open-nav-link" onClick={(e) => { e.preventDefault(); setMobileMenuOpen(false); onNavigate('home'); }}>
              HOME
            </a>
          </li>
          <li>
            <a href="#about" className="open-nav-link" onClick={(e) => { e.preventDefault(); setMobileMenuOpen(false); onNavigate('about'); }}>
              ABOUT US
            </a>
          </li>
          <li>
            <a href="#services" className="open-nav-link active" onClick={(e) => { e.preventDefault(); setMobileMenuOpen(false); }}>
              OUR SERVICES
            </a>
          </li>
          <li>
            <a href="#portfolio" className="open-nav-link" onClick={(e) => { e.preventDefault(); setMobileMenuOpen(false); onNavigate('home', 'portfolio'); }}>
              PROJECT GALLERY
            </a>
          </li>
          <li>
            <a href="#contacts" className="open-nav-link" onClick={(e) => { e.preventDefault(); setMobileMenuOpen(false); onNavigate('contacts'); }}>
              CONTACT US
            </a>
          </li>
        </ul>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <button className="open-cta-btn-pill" onClick={onOpenModal}>
            <span>GET YOUR DESIGN</span>
            <ChevronRight size={14} />
          </button>
          <button className="open-mobile-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} title="Toggle Navigation Menu">
            {mobileMenuOpen ? <X size={22} color="#34150F" /> : <Menu size={22} color="#34150F" />}
          </button>
        </div>
      </header>

      {/* ══ SLEEK MINIMAL SERVICE TABS NAVIGATION (NO HEAVY BOXES) ══ */}
      <nav className="open-service-tabs-bar">
        <div className="open-tabs-inner">
          {ALL_SERVICES_DATA.map((srv, idx) => {
            const isActive = activeIdx === idx;
            return (
              <button
                key={srv.id}
                className={`open-tab-btn ${isActive ? 'active' : ''}`}
                onClick={() => setActiveIdx(idx)}
              >
                <span className="tab-num">{srv.num}.</span>
                <span className="tab-text">{srv.title}</span>
                {isActive && <div className="tab-active-line"></div>}
              </button>
            );
          })}
        </div>
      </nav>

      {/* ══ MAIN OPEN EDITORIAL SERVICE STAGE ══ */}
      <main className="open-services-main">
        
        {/* HERO SECTION: OPEN 2-COLUMN LAYOUT */}
        <section className="open-hero-grid">
          
          {/* Left Column: Floating Architectural Image */}
          <div className="open-hero-img-col">
            <div className="open-hero-img-frame">
              <img src={currentService.heroImg} alt={currentService.title} />
              <div className="open-img-badge">
                <Sparkles size={12} color="#D39858" />
                <span>SERVICE {currentService.num} OF 06</span>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Text Narrative */}
          <div className="open-hero-text-col">
            <div className="open-section-pill">
              <span className="gold-dot"></span>
              <span>STUDIO SERVICES</span>
            </div>

            <h1 className="open-service-title">{currentService.title}</h1>
            <h2 className="open-service-headline">{currentService.headline}</h2>
            
            <p className="open-lead-desc">{currentService.subtitle}</p>
            {currentService.additionalPara && (
              <p className="open-lead-desc open-additional-desc">{currentService.additionalPara}</p>
            )}

            <div className="open-hero-actions">
              <button className="open-cta-btn-pill" onClick={onOpenModal}>
                <span>CONSULT WITH SAMEER AGRAWAL</span>
                <ChevronRight size={14} />
              </button>
            </div>
          </div>

        </section>

        {/* ══ 4 KEY VALUE PROPOSITIONS (OPEN GRID, ZERO BOX CARDS) ══ */}
        <section className="open-benefits-section">
          <div className="open-section-header">
            <div className="open-section-pill">
              <span className="gold-dot"></span>
              <span>CORE VALUE PROPOSITIONS</span>
            </div>
            <h2 className="open-section-heading">Why This Service Matters</h2>
          </div>

          <div className="open-benefits-grid">
            {currentService.benefits.map((benefit, idx) => (
              <div key={idx} className="open-benefit-item">
                <div className="open-benefit-top">
                  <span className="benefit-num-accent">{benefit.num}</span>
                  <div className="benefit-thumbs-icon">
                    <ThumbsUp size={16} color="#85431E" />
                  </div>
                </div>
                <h3 className="benefit-item-title">{benefit.title}</h3>
                <p className="benefit-item-desc">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ══ DUAL SHOWCASE IMAGE GALLERY (BORDERLESS & SPACIOUS) ══ */}
        <section className="open-showcase-section">
          <div className="open-showcase-grid">
            {currentService.showcaseImgs.map((imgUrl, idx) => (
              <div key={idx} className="open-showcase-card">
                <img src={imgUrl} alt={`${currentService.title} showcase ${idx + 1}`} />
                <div className="open-showcase-overlay"></div>
                <span className="open-showcase-label">iConcept Architectural Creation</span>
              </div>
            ))}
          </div>
        </section>

        {/* ══ OPEN EDITORIAL "WHY CHOOSE US" & DELIVERABLES CHECKLIST ══ */}
        <section className="open-details-split-section">
          
          {/* Left: Why Choose Us */}
          <div className="open-split-col">
            <h3 className="open-col-heading">Why Choose iConcept?</h3>
            <ul className="open-why-list">
              {currentService.whyChooseUs.map((item, idx) => (
                <li key={idx} className="open-why-item">
                  <span className="open-why-title">{item.title}</span>
                  <p className="open-why-text">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Deliverables Scope */}
          <div className="open-split-col">
            <h3 className="open-col-heading">{currentService.deliverablesTitle}</h3>
            <ul className="open-del-list">
              {currentService.deliverables.map((del, idx) => (
                <li key={idx} className="open-del-item">
                  <CheckCircle2 size={20} color="#D39858" className="open-del-check" />
                  <div>
                    <h4 className="open-del-title">{del.title}</h4>
                    <p className="open-del-desc">{del.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

        </section>

        {/* ══ HIGH-CONTRAST DARK ESPRESSO CTA BANNER ══ */}
        <section className="open-bottom-cta-card">
          <div className="open-cta-inner">
            <div className="open-cta-left">
              <span className="open-cta-badge">BESPOKE INTERIOR SOLUTIONS</span>
              <h3 className="open-cta-title">Ready To Transform Your Space?</h3>
              <p className="open-cta-subtitle">Schedule your complimentary 1-on-1 spatial consultation with Sameer Agrawal & Team.</p>
            </div>
            <button className="open-cta-gold-btn" onClick={onOpenModal}>
              <span>SCHEDULE CONSULTATION</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </section>

      </main>

      {/* ══ PRE-FOOTER BANNER ══ */}
      <div className="footer-banner-section" onClick={onOpenModal}>
        <img src={footerBanner} alt="iConcept Interiors" className="footer-banner-img" />
        <div className="footer-banner-mask"></div>
        <div className="footer-banner-center-content">
          <img src={LOGO_IMG} alt="iConcept Interiors Logo" className="footer-banner-logo" />
        </div>
      </div>

      {/* ══ FOOTER ══ */}
      <footer id="contacts" className="site-footer">
        <div className="site-footer__inner">
          <div className="footer-brand-col">
            <p className="footer-brand-tagline">
              We transform your vision into beautifully crafted spaces — Interior design that inspires, functions beautifully, and reflects your personality.
            </p>
            <div className="footer-contact-clean-list">
              <a href="tel:+919021703030" className="footer-contact-clean-item">
                <Phone size={14} className="footer-contact-clean-icon" />
                <span>+91 90217 03030</span>
              </a>
              <a href="mailto:sa@iconceptinteriors.com" className="footer-contact-clean-item">
                <Mail size={14} className="footer-contact-clean-icon" />
                <span>sa@iconceptinteriors.com</span>
              </a>
              <div className="footer-contact-clean-item">
                <MapPin size={14} className="footer-contact-clean-icon" />
                <span>165, Dronacharya Nagar, Trimurti Nagar, Nagpur – 440022</span>
              </div>
            </div>
          </div>

          <div className="footer-nav-section">
            <div className="footer-nav-col">
              <h5 className="footer-col-heading">The Studio</h5>
              <ul className="footer-nav-list">
                <li><a href="#home" onClick={(e) => { e.preventDefault(); onNavigate('home'); }}><span className="fn-arrow">→</span> Home</a></li>
                <li><a href="#about" onClick={(e) => { e.preventDefault(); onNavigate('about'); }}><span className="fn-arrow">→</span> About us</a></li>
                <li><a href="#services" onClick={(e) => { e.preventDefault(); }}><span className="fn-arrow">→</span> Our Services</a></li>
                <li><a href="#portfolio" onClick={(e) => { e.preventDefault(); onNavigate('home', 'portfolio'); }}><span className="fn-arrow">→</span> Project Gallery</a></li>
                <li><a href="#contacts" onClick={(e) => { e.preventDefault(); onNavigate('contacts'); }}><span className="fn-arrow">→</span> Contact us</a></li>
              </ul>
            </div>

            <div className="footer-nav-col">
              <h5 className="footer-col-heading">Client Services</h5>
              <ul className="footer-nav-list">
                <li><a href="#contacts" onClick={(e) => { e.preventDefault(); onNavigate('contacts'); }}><span className="fn-arrow">→</span> Design Consult</a></li>
                <li><a href="#contacts" onClick={(e) => { e.preventDefault(); onNavigate('contacts'); }}><span className="fn-arrow">→</span> Contact Us</a></li>
                <li><a href="#contacts" onClick={(e) => { e.preventDefault(); onNavigate('contacts'); }}><span className="fn-arrow">→</span> Get a Quote</a></li>
                <li><a href="#home" onClick={(e) => { e.preventDefault(); onNavigate('home'); }}><span className="fn-arrow">→</span> Privacy Policy</a></li>
                <li><a href="#home" onClick={(e) => { e.preventDefault(); onNavigate('home'); }}><span className="fn-arrow">→</span> Terms &amp; Conditions</a></li>
              </ul>
            </div>

            <div className="footer-nav-col">
              <h5 className="footer-col-heading">Follow Our Work</h5>
              <div className="footer-social-icons-row">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="footer-social-icon-circle" title="Instagram">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="footer-social-icon-circle" title="Facebook">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                </a>
                <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" className="footer-social-icon-circle" title="Pinterest">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.08 3.16 9.42 7.63 11.17-.11-.95-.2-2.41.04-3.45.22-.94 1.42-6.02 1.42-6.02s-.36-.72-.36-1.78c0-1.67.97-2.92 2.17-2.92 1.02 0 1.52.77 1.52 1.69 0 1.03-.66 2.57-1 3.99-.28 1.19.6 2.16 1.77 2.16 2.13 0 3.77-2.25 3.77-5.49 0-2.87-2.06-4.88-5.01-4.88-3.41 0-5.42 2.56-5.42 5.2 0 1.03.4 2.13.9 2.74.1.12.11.23.08.35-.09.38-.3.1.22-.34 1.39-.06.23-.2.31-.44.22-1.66-.77-2.7-3.21-2.7-5.17 0-4.2 3.06-8.07 8.81-8.07 4.63 0 8.23 3.3 8.23 7.71 0 4.6-2.9 8.3-6.93 8.3-1.35 0-2.62-.7-3.06-1.54l-.83 3.17c-.3 1.16-1.12 2.61-1.67 3.49C9.7 23.82 10.83 24 12 24c6.63 0 12-5.37 12-12S18.63 0 12 0z"/>
                  </svg>
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="footer-social-icon-circle" title="LinkedIn">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>
              </div>

              <div className="footer-review-box">
                <div className="footer-review-top">
                  <div className="footer-review-stars">
                    {[...Array(5)].map((_, i) => <Star key={i} size={13} fill="#D39858" color="#D39858" />)}
                  </div>
                  <span className="footer-review-score">4.9</span>
                </div>
                <p className="footer-review-count">43 Google Reviews</p>
              </div>
            </div>

          </div>
        </div>

        {/* ── FOUNDER BRAND SIGNATURE (GSAP + SCROLLTRIGGER REVEAL) ── */}
        <FooterBrandSignature />

        <div className="footer-rule">
          <div className="footer-rule-line"></div>
          <div className="footer-rule-diamond">◆</div>
          <div className="footer-rule-line"></div>
        </div>

        <div className="footer-bottom">
          <p className="footer-bottom-copy">© {new Date().getFullYear()} iConcept Interiors — All Rights Reserved</p>
          <p className="footer-bottom-craft">Crafted with precision · Nagpur, India</p>
        </div>
      </footer>

    </div>
  );
}

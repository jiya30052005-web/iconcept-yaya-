import React, { useState, useEffect } from 'react';
import Footer from './Footer';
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
  UtensilsCrossed,
  Factory,
  Hammer,
  Star
} from 'lucide-react';

const LOGO_IMG = 'https://iconceptinteriors.com/wp-content/uploads/2025/06/iConcept-Logo-300x133.png';

export const ALL_SERVICES_DATA = [
  {
    id: 'commercial',
    num: '01',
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
    num: '02',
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
    id: 'hospitality',
    num: '03',
    title: 'Hospitality Interior Design',
    icon: UtensilsCrossed,
    headline: 'Crafting Immersive, Luxury Experiences for Hotels & Dining',
    subtitle: 'From boutique hotels and luxury resorts to fine dining restaurants and lounges, we design memorable hospitality environments that enchant guests and elevate your brand.',
    heroImg: 'https://iconceptinteriors.com/wp-content/uploads/2025/08/1.jpg',
    benefits: [
      {
        num: '01',
        title: 'Unforgettable Guest Experience',
        desc: 'Atmospheric lighting and opulent decor designed to enthrall guests.'
      },
      {
        num: '02',
        title: 'Brand Differentiation',
        desc: 'Distinctive spatial themes that set your venue apart from competitors.'
      },
      {
        num: '03',
        title: 'Operational Flow',
        desc: 'Ergonomic layouts designed for smooth service and guest circulation.'
      },
      {
        num: '04',
        title: 'Durable Luxury Finishes',
        desc: 'High-traffic premium materials engineered for longevity and style.'
      }
    ],
    showcaseImgs: [
      'https://iconceptinteriors.com/wp-content/uploads/2025/08/1.jpg',
      'https://iconceptinteriors.com/wp-content/uploads/2025/08/4.jpg'
    ],
    whyChooseUs: [
      { title: 'Hospitality Mastery', text: 'Specialized experience in hotel lobbies, luxury suites, and fine dining bars.' },
      { title: 'Atmospheric Lighting', text: 'Mastery in mood lighting and acoustic spatial treatment.' },
      { title: 'Turnkey Delivery', text: 'End-to-end execution from initial concept render to grand opening.' }
    ],
    deliverablesTitle: 'Our Hospitality Interior Design Services Include',
    deliverables: [
      { title: 'Boutique Hotel & Suite Design', desc: 'Creating lavish rooms and welcoming lobby environments.' },
      { title: 'Fine Dining & Bar Interiors', desc: 'Designing atmospheric dining rooms, cocktail bars, and chef counters.' },
      { title: 'Lounge & Resort Spatial Planning', desc: 'Crafting serene indoor-outdoor guest lounge sanctuaries.' },
      { title: 'Custom Lighting & Joinery Specs', desc: 'Bespoke chandeliers, bar counters, and wall paneling.' }
    ]
  },
  {
    id: 'industrial',
    num: '04',
    title: 'Industrial Area Interior Design',
    icon: Factory,
    headline: 'Efficient, Robust & Modern Industrial Spatial Solutions',
    subtitle: 'Designing high-performance industrial spaces, tech parks, manufacturing hubs, and logistics facilities engineered for maximum productivity, safety, and modern aesthetic appeal.',
    heroImg: 'https://iconceptinteriors.com/wp-content/uploads/2025/08/3-1.jpg',
    benefits: [
      {
        num: '01',
        title: 'Optimized Industrial Workflow',
        desc: 'Strategic layout zoning that enhances operational efficiency and safety.'
      },
      {
        num: '02',
        title: 'High-Durability Materials',
        desc: 'Heavy-duty flooring, industrial lighting, and resilient wall cladding.'
      },
      {
        num: '03',
        title: 'Modern Corporate Identity',
        desc: 'Elevating manufacturing plants into modern, impressive industrial showcases.'
      },
      {
        num: '04',
        title: 'Regulatory & Safety Compliance',
        desc: 'Adherence to industrial safety norms, ventilation, and ergonomic standards.'
      }
    ],
    showcaseImgs: [
      'https://iconceptinteriors.com/wp-content/uploads/2025/08/3-1.jpg',
      'https://iconceptinteriors.com/wp-content/uploads/2025/08/3.jpg'
    ],
    whyChooseUs: [
      { title: 'Industrial Expertise', text: 'Deep knowledge of factory layouts, warehouse ergonomics, and structural loads.' },
      { title: 'Robust Engineering', text: 'Combining industrial durability with modern architectural refinement.' },
      { title: 'On-Time Execution', text: 'Streamlined project management to prevent operational downtime.' }
    ],
    deliverablesTitle: 'Our Industrial Area Design Services Include',
    deliverables: [
      { title: 'Factory Floor & Workshop Layouts', desc: 'Ergonomic machine and assembly line spatial zoning.' },
      { title: 'Industrial Administrative Offices', desc: 'Modern control rooms and executive offices overlooking production.' },
      { title: 'Logistics & Warehouse Architecture', desc: 'High-density storage planning and heavy-vehicle bay design.' },
      { title: 'Safety & Utility Integration', desc: 'HVAC, fire safety, and industrial power distribution schematics.' }
    ]
  },
  {
    id: 'renovation',
    num: '05',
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

      {/* ══ SITE FOOTER ══ */}
      <Footer onNavigate={onNavigate} onOpenModal={onOpenModal} />

    </div>
  );
}

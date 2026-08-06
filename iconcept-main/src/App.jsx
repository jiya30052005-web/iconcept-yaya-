import { useState, useEffect, useRef } from 'react';
import footerBanner from './assets/footer_banner_new.jpg';
import AboutUs from './AboutUs';
import ContactUs from './ContactUs';
import ServicesPage from './ServicesPage';
import Footer from './Footer';
import {
  ChevronRight,
  ChevronLeft,
  X,
  Menu,
  Phone,
  Mail,
  MapPin,
  Star,
  ArrowUp,
  ArrowRight,
  MessageCircle,
  CheckCircle2,
  Palette,
  Building2,
  Home,
  UtensilsCrossed,
  Factory,
  Hammer,
  ArrowUpRight,
  Quote
} from 'lucide-react';

const IMAGES = {
  logo: 'https://iconceptinteriors.com/wp-content/uploads/2025/06/iConcept-Logo-300x133.png',
  heroSlideshow: [
    {
      img: '/hero_user_1.jpg',
      tag: 'Commercial & Luxury Showroom',
      title: 'WORKSPACES THAT DRIVE SUCCESS',
      paragraph: 'Bespoke retail and commercial environments designed to elevate brand identity and guest status.'
    },
    {
      img: '/hero_user_2.jpg',
      tag: 'Bespoke Residential Living',
      title: 'WE DESIGN THE FEELING OF YOU',
      paragraph: 'Custom living spaces crafted with warmth, luxury furnishings, and timeless architectural elegance.'
    },
    {
      img: '/hero_user_3.jpg',
      tag: 'Outdoor & Landscape Architecture',
      title: 'VERDANT SKY TERRACE DESIGNS',
      paragraph: 'Functional outdoor living areas, green terraces, balconies, and garden landscapes blending nature with luxury.'
    }
  ],
  aboutDecor: 'https://iconceptinteriors.com/wp-content/uploads/2025/08/Untitled-design-4.jpg',
  portfolio: [
    {
      id: 1,
      title: 'Ajmera Luxury Showroom',
      category: 'Commercial',
      title: 'The Sky Villa Penthouse',
      category: 'Residential',
      year: '2025',
      img: 'https://iconceptinteriors.com/wp-content/uploads/2025/08/1.jpg',
      location: 'Nagpur'
    },
    {
      id: 2,
      title: 'Opulent Heritage Mansion',
      category: 'Residential',
      year: '2024',
      img: 'https://iconceptinteriors.com/wp-content/uploads/2025/08/2.jpg',
      location: 'Civil Lines, Nagpur'
    },
    {
      id: 3,
      title: 'Corporate Headquarters 165',
      category: 'Commercial',
      year: '2025',
      img: 'https://iconceptinteriors.com/wp-content/uploads/2025/08/3.jpg',
      location: 'Trimurti Nagar'
    },
    {
      id: 4,
      title: 'The Velvet Lounge & Bar',
      category: 'Hospitality',
      year: '2024',
      img: 'https://iconceptinteriors.com/wp-content/uploads/2025/08/4.jpg',
      location: 'Dharampeth, Nagpur'
    },
    {
      id: 5,
      title: 'Boutique Residence Wardha',
      category: 'Residential',
      year: '2024',
      img: 'https://iconceptinteriors.com/wp-content/uploads/2025/08/1-1.jpg',
      location: 'Wardha Road'
    },
    {
      id: 6,
      title: 'Apex Industrial Hub',
      category: 'Industrial',
      year: '2025',
      img: 'https://iconceptinteriors.com/wp-content/uploads/2025/08/2-1.jpg',
      location: 'MIDC, Nagpur'
    },
    {
      id: 7,
      title: 'Serene Villa Garden Court',
      category: 'Residential',
      year: '2024',
      img: 'https://iconceptinteriors.com/wp-content/uploads/2025/08/3-1.jpg',
      location: 'Ramdaspeth'
    },
    {
      id: 8,
      title: 'Dronacharya Corporate HQ',
      category: 'Commercial',
      year: '2025',
      img: 'https://iconceptinteriors.com/wp-content/uploads/2025/08/3.jpg',
      location: 'Nagpur'
    }
  ]
};

const SERVICES_DATA = [
  {
    icon: Building2,
    num: '01',
    title: 'Commercial Interior Design',
    desc: 'From corporate offices to boutique retail spaces and fine dining restaurants, we craft inspiring commercial environments that elevate your brand.',
    img: '/hero_user_1.jpg',
    tag: 'Corporate & Retail'
  },
  {
    icon: Home,
    num: '02',
    title: 'Residential Interior Design',
    desc: 'Bespoke home interiors for apartments, villas, and luxury residences crafted for warmth, comfort, elegance, and modern functional living.',
    img: '/hero_user_2.jpg',
    tag: 'Luxury Living'
  },
  {
    icon: UtensilsCrossed,
    num: '03',
    title: 'Hospitality Interior Design',
    desc: 'Boutique hotels, luxury resorts, fine dining restaurants, and lounges designed to create unforgettable guest experiences and distinct brand elegance.',
    img: 'https://iconceptinteriors.com/wp-content/uploads/2025/08/1.jpg',
    tag: 'Hotels & Dining'
  },
  {
    icon: Factory,
    num: '04',
    title: 'Industrial Area Interior Design',
    desc: 'High-performance industrial facilities, tech parks, manufacturing hubs, and logistics spaces engineered for maximum workflow, safety, and modern appeal.',
    img: 'https://iconceptinteriors.com/wp-content/uploads/2025/08/3-1.jpg',
    tag: 'Factories & Industrial Hubs'
  },
  {
    icon: Hammer,
    num: '05',
    title: 'Renovation and Remodeling',
    desc: 'Complete space transformations, structural redesigns, and luxury remodeling to give existing properties a brand-new elevated identity.',
    img: 'https://iconceptinteriors.com/wp-content/uploads/2025/08/3.jpg',
    tag: 'Full Transformation'
  }
];

const METHODOLOGY_STEPS = [
  {
    num: '01',
    phase: 'PHASE 01',
    title: 'Understanding Requirement & Planning',
    subtitle: 'Strategic Spatial Blueprint',
    desc: 'Deep dive into project vision, spatial requirements, lifestyle preferences, architectural scope, and strategic execution timeline.',
    img: '/hero_luxury_1.jpg',
    highlights: ['Lifestyle & Space Audit', 'Architectural Feasibility', 'Execution Timeline']
  },
  {
    num: '02',
    phase: 'PHASE 02',
    title: '2D / 3D Design',
    subtitle: 'Precision Architectural Visualization',
    desc: 'Developing precision 2D floor plans, lighting schematics, structural layouts, and ultra-high-definition 3D renders.',
    img: '/hero_luxury_2.jpg',
    highlights: ['2D Floor Zoning', 'Photorealistic 3D Renders', 'Custom Joinery Specs']
  },
  {
    num: '03',
    phase: 'PHASE 03',
    title: 'Design Presentation',
    subtitle: 'Interactive Client Review',
    desc: 'Interactive 3D walkthrough presentation, tactile material mood-board review, design refinement, and sign-off.',
    img: '/hero_luxury_3.jpg',
    highlights: ['3D Virtual Walkthrough', 'Tactile Material Samples', 'Final Concept Approval']
  },
  {
    num: '04',
    phase: 'PHASE 04',
    title: 'Site Fitout',
    subtitle: 'Precision Structural Execution',
    desc: 'Turnkey site execution, electrical/plumbing conduits, civil masonry, custom wall panelling, and HVAC integration.',
    img: '/hero_custom_1.jpg',
    highlights: ['Civil & Structural Work', 'Conduits & Electricals', 'Custom Wall Panelling']
  },
  {
    num: '05',
    phase: 'PHASE 05',
    title: 'Material Selection',
    subtitle: 'Luxury Curation & Sourcing',
    desc: 'Curating imported Italian marbles, bespoke wood joinery veneers, solid brass architectural hardware, and artisan fabrics.',
    img: '/hero_luxury_1.jpg',
    highlights: ['Imported Italian Marble', 'Bespoke Joinery Veneers', 'Solid Brass Hardware']
  },
  {
    num: '06',
    phase: 'PHASE 06',
    title: 'Quality Check',
    subtitle: '50+ Point Quality Certification',
    desc: 'Rigorous 50+ point quality audits, laser level alignment verification, surface finish checks, and zero-defect assurance.',
    img: '/hero_luxury_2.jpg',
    highlights: ['50+ Point Quality Audit', 'Laser Alignment Check', 'Zero-Defect Certification']
  },
  {
    num: '07',
    phase: 'PHASE 07',
    title: 'Delivery',
    subtitle: 'White-Glove Turnkey Handover',
    desc: 'White-glove turnkey handover, post-handover space orientation, deep cleaning, and lifetime structural warranty.',
    img: '/hero_luxury_3.jpg',
    highlights: ['White-Glove Handover', 'Deep Clean & Polishing', 'Lifetime Structural Warranty']
  }
];
const getSemiCircleNodePos = (index, total = 7, R = 165, cx = 250, cy = 210) => {
  const angleDeg = 180 - (index * 180) / (total - 1);
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + R * Math.cos(rad),
    y: cy - R * Math.sin(rad),
    angleDeg
  };
};

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [activeServiceIndex, setActiveServiceIndex] = useState(2);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', spaceType: 'Residential Interior', area: '500 - 1000 sq ft', budget: '15 - 30 Lakh' });

  const [activeProjectIndex, setActiveProjectIndex] = useState(0);

  const portfolioSliderRef = useRef(null);

  const [selectedServiceIdx, setSelectedServiceIdx] = useState(0);
  const statsRef = useRef(null);

  const [activeMethodologyStep, setActiveMethodologyStep] = useState(0);
  const [methodology3DTilt, setMethodology3DTilt] = useState({ x: 0, y: 0 });
  const [isPieAutoPlaying, setIsPieAutoPlaying] = useState(false);

  useEffect(() => {
    let timer;
    if (isPieAutoPlaying) {
      timer = setInterval(() => {
        setActiveMethodologyStep((prev) => (prev + 1) % 7);
      }, 3500);
    }
    return () => clearInterval(timer);
  }, [isPieAutoPlaying]);

  const handleMethodologyMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setMethodology3DTilt({
      x: (y / (rect.height / 2)) * -12,
      y: (x / (rect.width / 2)) * 12
    });
  };

  const handleMethodologyMouseLeave = () => {
    setMethodology3DTilt({ x: 0, y: 0 });
  };

  // Real-time smooth scroll listener for mirror glass ambient reflection
  useEffect(() => {
    const handleScroll = () => {
      if (!statsRef.current) return;
      const rect = statsRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const progress = (windowHeight - rect.top) / (windowHeight + rect.height);
      if (progress >= -0.2 && progress <= 1.2) {
        const shinePos = (progress - 0.5) * 80;
        statsRef.current.style.setProperty('--shine-pos', `${shinePos}%`);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPage]);

  const handleNavigate = (page, sectionId = null, serviceIdx = 0) => {
    setCurrentPage(page);
    if (serviceIdx !== undefined && serviceIdx !== null) {
      setSelectedServiceIdx(serviceIdx);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (sectionId && page === 'home') {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    }
  };

  // Auto-sliding 3-Image Cover Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlideIndex(prev => (prev + 1) % IMAGES.heroSlideshow.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const filterCategories = ['all', 'residential', 'commercial', 'hospitality', 'office'];

  const filteredPortfolio = activeFilter === 'all'
    ? IMAGES.portfolio
    : IMAGES.portfolio.filter(item => item.category.toLowerCase() === activeFilter);

  useEffect(() => {
    setActiveProjectIndex(0);
  }, [activeFilter]);

  const handlePrevProject = () => {
    setActiveProjectIndex((prev) => (prev === 0 ? filteredPortfolio.length - 1 : prev - 1));
  };

  const handleNextProject = () => {
    setActiveProjectIndex((prev) => (prev === filteredPortfolio.length - 1 ? 0 : prev + 1));
  };

  const scrollPortfolio = (direction) => {
    if (portfolioSliderRef.current) {
      const scrollAmount = direction === 'left' ? -380 : 380;
      portfolioSliderRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setIsModalOpen(false);
      setFormData({ name: '', phone: '', spaceType: 'Residential Interior', area: '500 - 1000 sq ft', budget: '15 - 30 Lakh' });
    }, 2500);
  };

  const currentSlide = IMAGES.heroSlideshow[currentSlideIndex];
  const activeService = SERVICES_DATA[activeServiceIndex];
  const ActiveServiceIcon = activeService.icon;

  if (currentPage === 'about') {
    return <AboutUs onNavigate={handleNavigate} onOpenModal={() => setIsModalOpen(true)} />;
  }

  if (currentPage === 'services') {
    return (
      <ServicesPage
        onNavigate={handleNavigate}
        onOpenModal={() => setIsModalOpen(true)}
        initialServiceIndex={selectedServiceIdx}
      />
    );
  }

  if (currentPage === 'contacts') {
    return <ContactUs onNavigate={handleNavigate} />;
  }

  return (
    <div className="landing-app">
      {/* Full-Width 16:9 Aspect Ratio Hero Cover Section */}
      <section id="home" className="hero-full-container">
        {/* Header embedded inside Hero section */}
        <header className="hero-navbar">
          <a href="#home" onClick={(e) => { e.preventDefault(); handleNavigate('home'); }}>
            <img src={IMAGES.logo} alt="iConcept Interiors Logo" className="hero-brand-logo-img" />
          </a>

          <ul className={`hero-nav-menu ${mobileMenuOpen ? 'mobile-active' : ''}`}>
            {mobileMenuOpen && (
              <button className="mobile-menu-close-btn" onClick={() => setMobileMenuOpen(false)}>
                <X size={28} color="#FFFFFF" />
              </button>
            )}
            <li><a href="#home" className={`hero-nav-link ${currentPage === 'home' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setMobileMenuOpen(false); handleNavigate('home'); }}>Home</a></li>
            <li><a href="#about" className="hero-nav-link" onClick={(e) => { e.preventDefault(); setMobileMenuOpen(false); handleNavigate('about'); }}>About us</a></li>
            <li><a href="#services" className="hero-nav-link" onClick={(e) => { e.preventDefault(); setMobileMenuOpen(false); handleNavigate('services', null, 0); }}>Our Services</a></li>
            <li><a href="#portfolio" className="hero-nav-link" onClick={(e) => { e.preventDefault(); setMobileMenuOpen(false); handleNavigate('home', 'portfolio'); }}>Project Gallery</a></li>
            <li><a href="#contacts" className="hero-nav-link" onClick={(e) => { e.preventDefault(); setMobileMenuOpen(false); handleNavigate('contacts'); }}>Contact us</a></li>
          </ul>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button className="hero-cta-btn" onClick={() => setIsModalOpen(true)}>
              Get Your Design <ChevronRight size={14} />
            </button>
            <button className="hero-mobile-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} title="Toggle Navigation Menu">
              {mobileMenuOpen ? <X size={22} color="#FFFFFF" /> : <Menu size={22} color="#FFFFFF" />}
            </button>
          </div>
        </header>

        {/* Ultra HD 2560x1440 16:9 Background Images */}
        {IMAGES.heroSlideshow.map((slide, idx) => (
          <div
            key={idx}
            className="hero-single-cover-bg"
            style={{
              backgroundImage: `url(${slide.img})`,
              opacity: idx === currentSlideIndex ? 1 : 0
            }}
          ></div>
        ))}
        <div className="hero-full-overlay"></div>

        {/* Hero Content Overlay */}
        <div className="hero-full-content">
          <div className="hero-left-text-box">
            <p className="hero-tag-subtitle">{currentSlide.tag}</p>
            <h1 className="hero-huge-title">{currentSlide.title}</h1>
          </div>

          <div className="hero-right-action-box">
            <p className="hero-right-paragraph">{currentSlide.paragraph}</p>
            <button className="btn-pill-white" onClick={() => setIsModalOpen(true)}>
              Get My Feeling <ChevronRight size={14} />
            </button>
          </div>
        </div>

        {/* Dots Controls */}
        <div className="hero-slideshow-dots">
          {IMAGES.heroSlideshow.map((_, idx) => (
            <button
              key={idx}
              className={`hero-dot-btn ${idx === currentSlideIndex ? 'active' : ''}`}
              onClick={() => setCurrentSlideIndex(idx)}
              title={`Slide ${idx + 1}`}
            ></button>
          ))}
        </div>
      </section>

      {/* Section 2: INNOVATED THEME-MATCHED ABOUT SECTION */}
      <section id="about" className="about-section">
        <div className="about-innovative-header">
          <div className="section-pill-tag-badge">
            <span className="gold-dot"></span>
            <span>STUDIO PHILOSOPHY</span>
          </div>
          <div className="about-title-wrapper">
            <span className="about-prefix-gold">AT</span>
            <h2 className="about-title-theme">iCONCEPT INTERIORS,</h2>
          </div>
        </div>

        <div className="about-philosophy-quote-box">
          <p className="about-lead-text-theme">
            We believe interior design is <span className="highlight-gold">more than just aesthetics</span> — it's about creating bespoke spaces that <span className="highlight-espresso">inspire</span>, function beautifully, and reflect the true essence of the people who inhabit them.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-image-card-theme">
            <img src={IMAGES.aboutDecor} alt="iConcept Interiors craftsmanship" />
            <div className="about-img-floating-badge">
              <span>EST. 2016 • CRAFTSMANSHIP & ELEGANCE</span>
            </div>
          </div>

          {/* UNIQUE LUXURY ARCHITECTURAL STATS SHOWCASE (NON-GENERIC GRID) */}
          <div className="unique-stats-showcase" ref={statsRef}>
            <div className="stats-pillars-row">
              {/* Pillar 1: YEARS OF EXCELLENCE */}
              <div className="stat-pillar-card mirror-tech-card">
                <div className="mirror-card-shine"></div>
                <div className="stat-pillar-top">
                  <span className="stat-highlight-badge">
                    <span className="badge-mirror-dot"></span>
                    YEARS OF EXCELLENCE
                  </span>
                  <span className="stat-huge-num">9+</span>
                </div>
                <p className="stat-pillar-desc">
                  Years into reimagining spaces & rewriting the rules of interior architecture.
                </p>
              </div>

              {/* Pillar 2: MASTER CRAFTSMEN */}
              <div className="stat-pillar-card mirror-tech-card">
                <div className="mirror-card-shine"></div>
                <div className="stat-pillar-top">
                  <span className="stat-highlight-badge">
                    <span className="badge-mirror-dot"></span>
                    MASTER CRAFTSMEN
                  </span>
                  <span className="stat-huge-num">20+</span>
                </div>
                <p className="stat-pillar-desc">
                  Expert designers & master artisans who know their craft inside out.
                </p>
              </div>

              {/* Pillar 3: COMPLETED PROJECTS */}
              <div className="stat-pillar-card mirror-tech-card">
                <div className="mirror-card-shine"></div>
                <div className="stat-pillar-top">
                  <span className="stat-highlight-badge">
                    <span className="badge-mirror-dot"></span>
                    COMPLETED PROJECTS
                  </span>
                  <span className="stat-huge-num">250+</span>
                </div>
                <p className="stat-pillar-desc">
                  Completed luxury residences, villas & commercial projects across India.
                </p>
              </div>
            </div>

            {/* Featured Quote Banner Below Pillars */}
            <div className="stats-quote-banner">
              <div className="quote-banner-left">
                <span className="quote-icon-gold">“</span>
                <p className="quote-banner-text">
                  Design isn't just what you see — it's how a space lives with you.
                </p>
              </div>
              <a href="#services" className="btn-quote-banner-cta">
                <span>Explore Methodology</span>
                <ChevronRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ══ EXACT MATCH SERVICES SECTION ══ */}
      <section id="services" className="services-section luxury-custom-services-section">
        {/* Section Header */}
        <div className="custom-services-header">
          <div className="services-pill-tag-badge">
            <span className="gold-dot"></span>
            <span>OUR SERVICES</span>
          </div>
          <h2 className="custom-services-title-allcaps">TRANSFORMING IDEAS INTO EXCEPTIONAL SPACES</h2>

          <button
            className="btn-view-all-services"
            onClick={() => handleNavigate('services', null, 0)}
          >
            <span>VIEW ALL SERVICES</span>
            <ChevronRight size={14} />
          </button>
        </div>

        <div className="services-custom-grid">
          {/* Left Column: Interactive List of Services */}
          <div className="services-custom-list">
            {SERVICES_DATA.map((service, index) => {
              const ServiceIcon = service.icon;
              const isActive = activeServiceIndex === index;
              return (
                <div
                  key={index}
                  className={`service-list-row ${isActive ? 'active-row' : ''}`}
                  onMouseEnter={() => setActiveServiceIndex(index)}
                  onClick={() => {
                    setActiveServiceIndex(index);
                    handleNavigate('services', null, index);
                  }}
                >
                  <div className="service-row-left">
                    <div className="service-row-icon-box">
                      <ServiceIcon size={18} />
                    </div>
                    <span className="service-row-title">{service.title}</span>
                  </div>

                  <div className="service-row-arrow-box">
                    <ChevronRight size={14} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Featured Card for Active Service */}
          <div className="service-card-feature">
            {/* Top Photo Frame */}
            <div className="service-card-image-wrapper">
              <img
                key={activeServiceIndex}
                src={activeService.img}
                alt={activeService.title}
                className="service-card-img"
              />
              <div className="service-card-tag-pill">
                <span>{activeService.tag ? activeService.tag.toUpperCase() : 'ARCHITECTURE'}</span>
              </div>
            </div>

            {/* Bottom Dark Card Container */}
            <div className="service-card-dark-body">
              {/* Header Badge: Icon + SERVICE 0X */}
              <div className="service-card-meta">
                <ActiveServiceIcon size={18} className="meta-gold-icon" />
                <span className="meta-gold-text">SERVICE 0{activeServiceIndex + 1}</span>
              </div>

              {/* Title */}
              <h3 className="service-card-title">{activeService.title}</h3>

              {/* Description */}
              <p className="service-card-description">{activeService.desc}</p>

              {/* Bottom Actions Row */}
              <div className="service-card-footer">
                <button
                  className="service-card-up-btn"
                  onClick={scrollToTop}
                  title="Scroll to top"
                >
                  <ArrowUp size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ iCONCEPT METHODOLOGY: 180° LUXURY SEMI-CIRCLE ARCH PROCESS ══ */}
      <section className="work-section blended-work-section methodology-theme-section">
        <div className="section-header-flex">
          <div>
            <div className="section-pill-tag-badge">
              <span className="gold-dot"></span>
              <span>iCONCEPT METHODOLOGY</span>
            </div>
            <h2 className="section-title">
              Crafting Spaces That Inspire. <span className="highlight-gold-text">Our 7-Step Arch Process</span>
            </h2>
          </div>
          <p className="methodology-header-desc">
            Explore our 7-step high-tech architectural methodology. Click any node on the 180° Arch or step pill below to inspect the phase.
          </p>
        </div>

        {/* 180° Semi-Circle Arch Dial + Luxury Showcase Stage Grid */}
        <div className="arch-methodology-stage-grid">
          {/* Left Column: 180° Semi-Circle Dial Visualizer */}
          <div className="arch-dial-3d-stage">
            <div className="arch-ambient-glow"></div>
            
            <div className="arch-dial-viewport">
              <svg viewBox="0 0 500 270" className="arch-dial-svg">
                <defs>
                  <linearGradient id="archGoldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#B57D40" />
                    <stop offset="50%" stopColor="#D39858" />
                    <stop offset="100%" stopColor="#FFFFFF" />
                  </linearGradient>
                  <filter id="nodeGlowFilter" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="5" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>

                {/* Outer Decorative Track */}
                <path d="M 70 210 A 180 180 0 0 1 430 210" fill="none" stroke="rgba(211,152,88,0.2)" strokeWidth="1.5" strokeDasharray="6 6" />
                
                {/* Base 180° Semi-Circle Arch Track */}
                <path d="M 85 210 A 165 165 0 0 1 415 210" fill="none" stroke="#E2D7CC" strokeWidth="4" strokeLinecap="round" />
                
                {/* Active Progress Laser Arc along the 180° Semi-Circle */}
                <path 
                  d="M 85 210 A 165 165 0 0 1 415 210" 
                  fill="none" 
                  stroke="url(#archGoldGrad)" 
                  strokeWidth="5" 
                  strokeLinecap="round" 
                  strokeDasharray="518.36"
                  strokeDashoffset={518.36 - (activeMethodologyStep / 6) * 518.36}
                  style={{ transition: 'stroke-dashoffset 0.6s cubic-bezier(0.16, 1, 0.3, 1)' }}
                  filter="url(#nodeGlowFilter)"
                />

                {/* 7 Interactive Nodes positioned along the 180° Arch */}
                {METHODOLOGY_STEPS.map((step, idx) => {
                  const isActive = activeMethodologyStep === idx;
                  const pos = getSemiCircleNodePos(idx, 7, 165, 250, 210);

                  return (
                    <g 
                      key={step.num}
                      className={`arch-node-item ${isActive ? 'active-arch-node' : ''}`}
                      onClick={() => setActiveMethodologyStep(idx)}
                      style={{ cursor: 'pointer' }}
                    >
                      {/* Active Outer Pulsing Ring */}
                      {isActive && (
                        <circle 
                          cx={pos.x} 
                          cy={pos.y} 
                          r="22" 
                          fill="rgba(211, 152, 88, 0.25)" 
                          stroke="var(--primary-gold, #D39858)" 
                          strokeWidth="1.5" 
                          className="arch-node-pulse-ring" 
                        />
                      )}
                      
                      {/* Node Circle Orb */}
                      <circle 
                        cx={pos.x} 
                        cy={pos.y} 
                        r={isActive ? "15" : "11"} 
                        fill={isActive ? "#B57D40" : "#FFFFFF"} 
                        stroke={isActive ? "#FFFFFF" : "#C4B6A6"} 
                        strokeWidth={isActive ? "3" : "2"} 
                        style={{ transition: 'all 0.35s ease' }}
                        filter={isActive ? 'url(#nodeGlowFilter)' : undefined}
                      />

                      {/* Number Text inside/near node */}
                      <text
                        x={pos.x}
                        y={pos.y + (idx === 0 || idx === 6 ? -22 : -20)}
                        textAnchor="middle"
                        fill={isActive ? "#2B1C17" : "#7A6A60"}
                        fontSize={isActive ? "13" : "11"}
                        fontWeight={isActive ? "800" : "600"}
                        fontFamily="var(--font-display)"
                      >
                        {step.num}
                      </text>
                    </g>
                  );
                })}

                {/* Center Base Semi-Circle Info */}
                <circle cx="250" cy="210" r="48" fill="#FAF8F5" stroke="#E2D7CC" strokeWidth="1.5" />
                <text x="250" y="200" textAnchor="middle" fill="#B57D40" fontSize="9" fontWeight="700" letterSpacing="1.5" fontFamily="var(--font-display)">
                  STEP
                </text>
                <text x="250" y="222" textAnchor="middle" fill="#2B1C17" fontSize="20" fontWeight="400" fontFamily="var(--font-display)">
                  {METHODOLOGY_STEPS[activeMethodologyStep].num}
                </text>
              </svg>
            </div>

            {/* Tour Button & Step Indicator */}
            <div className="arch-controls-footer">
              <span className="arch-step-indicator-text">
                PHASE 0{activeMethodologyStep + 1} OF 07
              </span>

              <button 
                className={`arch-tour-btn ${isPieAutoPlaying ? 'active-tour' : ''}`}
                onClick={() => setIsPieAutoPlaying(!isPieAutoPlaying)}
              >
                <span className="arch-tour-dot"></span>
                {isPieAutoPlaying ? 'PAUSE ARCH TOUR' : 'AUTO-PLAY TOUR'}
              </button>
            </div>
          </div>

          {/* Right Column: Ultra-Luxury Glassmorphism Showcase Card */}
          <div className="arch-showcase-stage">
            <div 
              className="arch-glass-showcase-card"
              onMouseMove={handleMethodologyMouseMove}
              onMouseLeave={handleMethodologyMouseLeave}
              style={{
                transform: `perspective(1200px) rotateX(${methodology3DTilt.x}deg) rotateY(${methodology3DTilt.y}deg)`
              }}
            >
              {/* Glass Mirror Card Content */}
              <div className="arch-card-top">
                <span className="arch-phase-tag-gold">
                  <span className="arch-tag-dot"></span>
                  {METHODOLOGY_STEPS[activeMethodologyStep].phase}
                </span>
                <span className="arch-step-count-badge">
                  0{activeMethodologyStep + 1} / 07
                </span>
              </div>

              {/* Main Content & Image Grid */}
              <div className="arch-card-main-grid">
                <div className="arch-card-text-block">
                  <h3 className="arch-card-title">
                    {METHODOLOGY_STEPS[activeMethodologyStep].title}
                  </h3>
                  <p className="arch-card-subtitle">
                    {METHODOLOGY_STEPS[activeMethodologyStep].subtitle}
                  </p>
                  <p className="arch-card-desc">
                    {METHODOLOGY_STEPS[activeMethodologyStep].desc}
                  </p>

                  <div className="arch-highlights-flex">
                    {METHODOLOGY_STEPS[activeMethodologyStep].highlights.map((item, i) => (
                      <span key={i} className="arch-pill-item">
                        <span className="arch-check-mark">✓</span> {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="arch-card-img-window">
                  <img 
                    src={METHODOLOGY_STEPS[activeMethodologyStep].img} 
                    alt={METHODOLOGY_STEPS[activeMethodologyStep].title} 
                    className="arch-window-img"
                  />
                  <div className="arch-window-glass-shine"></div>
                </div>
              </div>

              {/* Footer Controls */}
              <div className="arch-card-footer">
                <button 
                  className="arch-nav-prev-next"
                  onClick={() => setActiveMethodologyStep((prev) => (prev > 0 ? prev - 1 : 6))}
                >
                  <ChevronLeft size={16} /> PREVIOUS PHASE
                </button>

                <div className="arch-dots-tracker">
                  {METHODOLOGY_STEPS.map((_, dotIdx) => (
                    <span 
                      key={dotIdx}
                      className={`arch-dot ${activeMethodologyStep === dotIdx ? 'active' : ''}`}
                      onClick={() => setActiveMethodologyStep(dotIdx)}
                    />
                  ))}
                </div>

                <button 
                  className="arch-nav-prev-next"
                  onClick={() => setActiveMethodologyStep((prev) => (prev < 6 ? prev + 1 : 0))}
                >
                  NEXT PHASE <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Horizontal Quick Select Pills */}
        <div className="arch-quick-pills-row">
          {METHODOLOGY_STEPS.map((step, idx) => (
            <button
              key={step.num}
              className={`arch-quick-pill ${activeMethodologyStep === idx ? 'active-pill' : ''}`}
              onClick={() => setActiveMethodologyStep(idx)}
            >
              <span className="pill-step-num">{step.num}</span>
              <span className="pill-step-title">{step.title}</span>
            </button>
          ))}
        </div>
      </section>

      {/* ==========================================================================
          3D COVERFLOW CAROUSEL SELECTED PROJECTS GALLERY (SINGLE VIEWPORT FIT)
          ========================================================================== */}
      <section id="portfolio" className="coverflow-portfolio-section single-viewport-section">
        <div className="coverflow-section-header">
          <div className="section-pill-tag-badge">
            <span className="gold-dot"></span>
            <span>COMPLETED PROJECTS</span>
          </div>
          <h2 className="section-title coverflow-main-title">
            Most Loved <span className="highlight-gold-text">Architectural Creations</span>
          </h2>

          {/* Filter Pills */}
          <div className="awwwards-filter-wrapper coverflow-filter-wrapper">
            <div className="awwwards-filter-pills">
              {filterCategories.map(cat => (
                <button
                  key={cat}
                  className={`awwwards-filter-pill ${activeFilter === cat ? 'active' : ''}`}
                  onClick={() => setActiveFilter(cat)}
                >
                  {cat.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 3D Cover Flow Stage */}
        <div className="coverflow-stage-wrapper">
          {/* Navigation Arrow Left */}
          <button
            className="coverflow-arrow-btn coverflow-arrow-left"
            onClick={handlePrevProject}
            aria-label="Previous Project"
          >
            <ChevronLeft size={20} />
          </button>

          {/* 3D Cards Container */}
          <div className="coverflow-cards-container">
            {filteredPortfolio.map((item, index) => {
              const totalItems = filteredPortfolio.length;
              let diff = index - activeProjectIndex;

              // Circular wrap distance calculation
              if (diff > totalItems / 2) diff -= totalItems;
              if (diff < -totalItems / 2) diff += totalItems;

              const isCenter = diff === 0;

              // Card position class
              let cardClass = 'coverflow-card';
              if (isCenter) cardClass += ' center-card';
              else if (diff === -1) cardClass += ' left-card-1';
              else if (diff === 1) cardClass += ' right-card-1';
              else if (diff === -2) cardClass += ' left-card-2';
              else if (diff === 2) cardClass += ' right-card-2';
              else cardClass += ' hidden-card';

              return (
                <div
                  key={item.id}
                  className={cardClass}
                  onClick={() => {
                    if (isCenter) {
                      setIsModalOpen(true);
                    } else {
                      setActiveProjectIndex(index);
                    }
                  }}
                >
                  <div className="coverflow-card-inner">
                    {/* Top Pill Badge */}
                    <div className="coverflow-card-badge">
                      <span className="gold-dot"></span>
                      <span>{item.category.toUpperCase()}</span>
                    </div>

                    {/* Image */}
                    <img src={item.img} alt={item.title} className="coverflow-card-img" />

                    {/* Gradient Overlay & Text Info */}
                    <div className="coverflow-card-overlay"></div>
                    <div className="coverflow-card-content">
                      <span className="coverflow-card-year">{item.year} • {item.location}</span>
                      <h3 className="coverflow-card-title">{item.title}</h3>
                      <div className="coverflow-card-footer">
                        <span className="coverflow-card-tag">{item.category} Design</span>
                        <div className="coverflow-card-action">
                          <span>EXPLORE</span>
                          <ArrowUpRight size={12} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Navigation Arrow Right */}
          <button
            className="coverflow-arrow-btn coverflow-arrow-right"
            onClick={handleNextProject}
            aria-label="Next Project"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Compact Bottom Controls (Dots + View All) */}
        <div className="coverflow-bottom-controls">
          <div className="coverflow-dots-container">
            {filteredPortfolio.map((_, idx) => (
              <button
                key={idx}
                className={`coverflow-dot ${idx === activeProjectIndex ? 'active' : ''}`}
                onClick={() => setActiveProjectIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <button className="coverflow-compact-viewall-btn" onClick={() => setIsModalOpen(true)}>
            <span>VIEW ALL</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="testimonials-section">
        {/* Background Ambient Orbs for Ultra-Glass Blur Effect */}
        <div className="glass-ambient-orb orb-gold-1"></div>
        <div className="glass-ambient-orb orb-gold-2"></div>
        <div className="glass-ambient-orb orb-sand-3"></div>

        <div className="testimonials-header-wrapper">
          <div className="testimonials-title-block">
            <div className="section-pill-tag-badge">
              <span className="gold-dot"></span>
              <span>CLIENT REVIEWS</span>
            </div>
            <h2 className="section-title testimonials-main-title">
              What Our <span className="highlight-gold-text">Clients Say</span>
            </h2>
          </div>

          <div className="google-rating-summary-pill">
            <div className="rating-badge-stars">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={15} fill="var(--primary-gold)" color="var(--primary-gold)" />
              ))}
            </div>
            <div className="rating-badge-info">
              <span className="rating-score">4.9 / 5.0</span>
              <span className="rating-divider">•</span>
              <span className="rating-count">43+ Verified Reviews</span>
            </div>
            <span className="google-badge-tag">G</span>
          </div>
        </div>

        <div className="testimonials-cards-grid">
          {[
            {
              name: 'Shreya Bhoyar',
              role: '3BHK Homeowner • Nagpur',
              initial: 'SB',
              rating: 5,
              tag: 'Verified Homeowner',
              review: 'We wanted a minimalistic yet appealing decor for our new 3BHK apartment. We approached iConcept because they had a versatile portfolio. Sameer ji and the team were super flexible when blending requirements with design aesthetics.'
            },
            {
              name: 'Rodney John',
              role: 'Commercial Space • Nagpur',
              initial: 'RJ',
              rating: 5,
              tag: 'Verified Client',
              review: 'It was my first work with them and it was really great! The design, the work finishing, and creativity are best in price. They have a good backend team to work on the model and design you choose.'
            },
            {
              name: 'Dr. Aniket Verma',
              role: 'Luxury Villa Interior • Nagpur',
              initial: 'AV',
              rating: 5,
              tag: 'Verified Homeowner',
              review: 'iConcept Interiors transformed our dream villa into reality with exceptional attention to detail. Their 3D visualization matched the final execution 100%. Highly recommended for luxury projects!'
            }
          ].map((item, index) => (
            <div className="testimonial-card-v2" key={index}>
              <div className="testimonial-card-glare"></div>
              <div className="testimonial-quote-watermark">
                <Quote size={52} color="var(--primary-gold)" opacity={0.12} />
              </div>

              <div className="testimonial-card-top">
                <div className="testimonial-stars-row">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} size={14} fill="var(--primary-gold)" color="var(--primary-gold)" />
                  ))}
                </div>
                <span className="testimonial-verified-badge">
                  <CheckCircle2 size={12} /> {item.tag}
                </span>
              </div>

              <p className="testimonial-text-v2">"{item.review}"</p>

              <div className="testimonial-author-block">
                <div className="testimonial-avatar">
                  <span>{item.initial}</span>
                </div>
                <div className="testimonial-author-info">
                  <h4 className="testimonial-author-name">{item.name}</h4>
                  <p className="testimonial-author-role">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>



      {/* ══ SITE FOOTER ══ */}
      <Footer 
        onNavigate={handleNavigate} 
        onOpenModal={() => setIsModalOpen(true)} 
      />

      {/* Inquiry Modal */}
      {isModalOpen && (
        <div className="modal-backdrop" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setIsModalOpen(false)}>
              <X size={24} />
            </button>

            {!formSubmitted ? (
              <>
                <span className="modal-tag-gold">CONSULTATION REQUEST</span>
                <h2 className="modal-title-main">
                  Get Your Design
                </h2>
                <form onSubmit={handleFormSubmit}>
                  <div className="form-group">
                    <label className="form-label">FULL NAME</label>
                    <input
                      type="text"
                      className="form-input"
                      required
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">PHONE NUMBER</label>
                    <input
                      type="tel"
                      className="form-input"
                      required
                      placeholder="+91 9021703030"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">PROJECT TYPE</label>
                    <select
                      className="form-select"
                      value={formData.spaceType}
                      onChange={e => setFormData({ ...formData, spaceType: e.target.value })}
                    >
                      <option value="Residential Interior">Residential Interior</option>
                      <option value="Commercial Interior">Commercial Interior</option>
                      <option value="2D/3D Layouts">2D/3D Layouts</option>
                      <option value="Renovation & Remodeling">Renovation & Remodeling</option>
                    </select>
                  </div>

                  <div className="form-row-2col">
                    <div className="form-group">
                      <label className="form-label">AREA</label>
                      <select
                        className="form-select"
                        value={formData.area}
                        onChange={e => setFormData({ ...formData, area: e.target.value })}
                      >
                        <option value="500 - 1000 sq ft">500 - 1000 sq ft</option>
                        <option value="1000 - 2000 sq ft">1000 - 2000 sq ft</option>
                        <option value="2000 - 3000 sq ft">2000 - 3000 sq ft</option>
                        <option value="3000 - 4000 sq ft">3000 - 4000 sq ft</option>
                        <option value="4000 & Above sq ft">4000 & Above sq ft</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label className="form-label">BUDGET</label>
                      <select
                        className="form-select"
                        value={formData.budget}
                        onChange={e => setFormData({ ...formData, budget: e.target.value })}
                      >
                        <option value="15 - 30 Lakh">15 - 30 Lakh</option>
                        <option value="30 - 50 Lakh">30 - 50 Lakh</option>
                        <option value="50 Lakh - 1 Cr">50 Lakh - 1 Cr</option>
                        <option value="1 - 2 Cr">1 - 2 Cr</option>
                        <option value="2 Cr & Above">2 Cr & Above</option>
                      </select>
                    </div>
                  </div>

                  <button type="submit" className="btn-submit-full">
                    SUBMIT REQUEST
                  </button>
                </form>
              </>
            ) : (
              <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                <CheckCircle2 size={54} style={{ color: 'var(--color-espresso)', margin: '0 auto 1rem auto' }} />
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', color: 'var(--color-espresso)' }}>
                  Inquiry Received
                </h3>
                <p style={{ color: 'var(--color-text-muted)', marginTop: '0.5rem', fontWeight: 300 }}>
                  Thank you, {formData.name}. The iConcept team will contact you shortly!
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// Helpers
function indexToNum(index) {
  return index + 1;
}

function serviceNumFormat(num) {
  return num < 10 ? `0${num}` : `${num}`;
}

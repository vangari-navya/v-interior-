import React, { useState, useEffect, Component } from 'react';
import Lenis from 'lenis';

import CustomCursor from './components/CustomCursor';
import PageLoader from './components/PageLoader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BrandPartnersMarquee from './components/BrandPartnersMarquee';
import FeaturedCategories from './components/FeaturedCategories';
import WhyChooseUs from './components/WhyChooseUs';
import FurnitureShowcase from './components/FurnitureShowcase';
import BuyingProcess from './components/BuyingProcess';
import InteriorGallery from './components/InteriorGallery';
import AboutSection from './components/AboutSection';
import ReviewsSection from './components/ReviewsSection';
import ShowroomVisit from './components/ShowroomVisit';
import FaqAccordion from './components/FaqAccordion';
import InstagramGrid from './components/InstagramGrid';
import ContactSection from './components/ContactSection';
import FloatingActions from './components/FloatingActions';
import Footer from './components/Footer';

// React Error Boundary Class to catch component errors safely
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.warn("Caught component error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState('All');
  const [activeSection, setActiveSection] = useState('hero');

  // Safe Lenis Smooth Scroll initialization
  useEffect(() => {
    let lenis = null;
    let rafId = null;

    try {
      lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 2
      });

      function raf(time) {
        if (lenis) {
          lenis.raf(time);
          rafId = requestAnimationFrame(raf);
        }
      }

      rafId = requestAnimationFrame(raf);
    } catch (e) {
      console.warn("Lenis smooth scroll fallback:", e);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (lenis) lenis.destroy();
    };
  }, []);

  // Scroll Spy for active nav highlight
  useEffect(() => {
    const sectionIds = ['hero', 'categories', 'showcase', 'why-us', 'gallery', 'about', 'reviews', 'showroom', 'contact'];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;
      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleCategorySelect = (categoryId) => {
    setActiveCategoryFilter(categoryId);
    scrollToSection('showcase');
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white selection:bg-[#C89B5C] selection:text-[#0B0B0B]">
      {/* 1. Page Loader curtain reveal */}
      <PageLoader onFinish={() => setLoading(false)} />

      {/* 2. Custom Luxury Mouse Cursor */}
      <ErrorBoundary>
        <CustomCursor />
      </ErrorBoundary>

      {/* 3. Sticky Glassmorphism Header Navbar */}
      <Navbar
        activeSection={activeSection}
        onNavigate={scrollToSection}
      />

      {/* 4. Main Page Sections */}
      <main>
        {/* Hero Section */}
        <ErrorBoundary>
          <Hero
            onExploreClick={() => scrollToSection('categories')}
            onVisitClick={() => scrollToSection('showroom')}
          />
        </ErrorBoundary>

        {/* Marquee of Luxury Hardware & Wood Partners */}
        <BrandPartnersMarquee />

        {/* Featured Categories Grid */}
        <FeaturedCategories
          onSelectCategory={handleCategorySelect}
        />

        {/* Why Choose Us Timeline */}
        <WhyChooseUs />

        {/* Furniture Showcase & Quick Modal */}
        <FurnitureShowcase
          activeCategoryFilter={activeCategoryFilter}
          onFilterChange={(cat) => setActiveCategoryFilter(cat)}
        />

        {/* Bespoke Furniture & Interior Process Roadmap */}
        <BuyingProcess />

        {/* Interior Gallery Masonry */}
        <InteriorGallery />

        {/* About Section */}
        <AboutSection
          onVisitClick={() => scrollToSection('showroom')}
        />

        {/* Customer Reviews & Google Rating */}
        <ReviewsSection />

        {/* Kompally Showroom Visit & Interactive Map */}
        <ShowroomVisit />

        {/* FAQ Accordion */}
        <FaqAccordion />

        {/* Instagram Transformations */}
        <InstagramGrid />

        {/* Contact Form Section */}
        <ContactSection />
      </main>

      {/* 5. Floating Actions & Footer */}
      <FloatingActions />
      <Footer onNavigate={scrollToSection} />
    </div>
  );
}

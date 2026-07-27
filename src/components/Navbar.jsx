import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPhoneAlt, FaWhatsapp, FaBars, FaTimes, FaMapMarkerAlt } from 'react-icons/fa';
import { COMPANY_INFO } from '../data/furnitureData';

export default function Navbar({ activeSection, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.documentElement.classList.add('mobile-menu-open');
      document.body.style.overflow = 'hidden';
    } else {
      document.documentElement.classList.remove('mobile-menu-open');
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.documentElement.classList.remove('mobile-menu-open');
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { id: 'hero', label: 'Home', telugu: 'హోమ్' },
    { id: 'categories', label: 'Categories', telugu: 'వర్గాలు' },
    { id: 'showcase', label: 'Collections', telugu: 'సేకరణలు' },
    { id: 'why-us', label: 'Why Us', telugu: 'ఎందుకు మనం' },
    { id: 'gallery', label: 'Gallery', telugu: 'గ్యాలరీ' },
    { id: 'about', label: 'About', telugu: 'మా గురించి' },
    { id: 'reviews', label: 'Reviews', telugu: 'రివ్యూస్' },
    { id: 'showroom', label: 'Showroom', telugu: 'షోరూమ్' },
    { id: 'contact', label: 'Contact', telugu: 'సంప్రదించండి' }
  ];

  const handleNavClick = (id) => {
    setMobileMenuOpen(false);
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

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'py-3 bg-[#0B0B0B]/90 backdrop-blur-xl border-b border-[#C89B5C]/25 shadow-[0_10px_35px_rgba(0,0,0,0.9)]'
            : 'py-4 lg:py-5 bg-gradient-to-b from-[#0B0B0B]/95 via-[#0B0B0B]/50 to-transparent'
        }`}
      >
        <div className="w-full max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-2 xl:gap-4">
            {/* Brand Logo */}
            <a
              href="#hero"
              onClick={(e) => { e.preventDefault(); handleNavClick('hero'); }}
              className="flex items-center gap-2.5 sm:gap-3 group focus:outline-none flex-shrink-0"
              data-cursor="HOME"
            >
              {/* Crest Logo Icon */}
              <div className="relative w-9 h-9 sm:w-10 sm:h-10 xl:w-11 xl:h-11 rounded-full border border-[#C89B5C]/50 flex items-center justify-center bg-gradient-to-br from-[#1C1712] to-[#0B0B0B] group-hover:border-[#C89B5C] transition-colors duration-300 shadow-[0_0_15px_rgba(200,155,92,0.2)]">
                <span className="font-serif-luxury font-bold text-base sm:text-lg xl:text-xl text-[#C89B5C] group-hover:scale-110 transition-transform duration-300">
                  V
                </span>
                <span className="absolute -bottom-1 -right-1 w-3 h-3 bg-[#C89B5C] rounded-full border-2 border-[#0B0B0B]" />
              </div>

              {/* Text Titles */}
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-serif-luxury text-base sm:text-lg xl:text-xl font-bold tracking-wide text-white group-hover:text-[#C89B5C] transition-colors duration-300 whitespace-nowrap">
                    V INTERIOR <span className="text-[#C89B5C]">GALLERY</span>
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[9px] xl:text-[10px] tracking-wider text-[#A1A1A1] font-btn uppercase whitespace-nowrap">
                  <span className="text-[#C89B5C] font-serif-luxury font-medium">వి ఇంటీరియర్ గ్యాలరీ</span>
                  <span className="hidden xl:inline">• KOMPALLY HYDERABAD</span>
                </div>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1.5 2xl:gap-3 flex-shrink min-w-0">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleNavClick(link.id)}
                    data-cursor={link.label.toUpperCase()}
                    className={`relative px-2 xl:px-3 py-1.5 text-xs xl:text-sm font-medium font-btn tracking-wider whitespace-nowrap transition-colors duration-300 ${
                      isActive ? 'text-[#C89B5C]' : 'text-gray-300 hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <motion.div
                        layoutId="activeNavIndicator"
                        className="absolute bottom-0 left-2 right-2 h-[2px] bg-gradient-to-r from-[#8B5E3C] via-[#C89B5C] to-[#FFF0D4] rounded-full shadow-[0_0_10px_#C89B5C]"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* CTA Buttons Header Right */}
            <div className="hidden lg:flex items-center gap-2 xl:gap-3 flex-shrink-0">
              {/* Direct Call Button */}
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                data-cursor="CALL NOW"
                className="flex items-center gap-1.5 px-3 py-2 xl:px-4 xl:py-2 text-xs font-btn font-semibold tracking-wider text-[#C89B5C] border border-[#C89B5C]/35 rounded-full hover:bg-[#C89B5C]/15 transition-all duration-300 glass-card shadow-sm whitespace-nowrap"
              >
                <FaPhoneAlt className="text-xs text-[#C89B5C] animate-pulse" />
                <span>08008886000</span>
              </a>

              {/* Showroom Directions CTA */}
              <button
                onClick={() => handleNavClick('showroom')}
                data-cursor="VISIT US"
                className="relative group overflow-hidden px-4 py-2 xl:px-5 xl:py-2 text-xs font-btn font-bold tracking-wider text-[#0B0B0B] bg-gradient-to-r from-[#C89B5C] via-[#D8AD6E] to-[#C89B5C] rounded-full shadow-[0_0_20px_rgba(200,155,92,0.35)] hover:shadow-[0_0_30px_rgba(200,155,92,0.7)] transition-all duration-300 whitespace-nowrap flex-shrink-0"
              >
                <span className="relative z-10 flex items-center gap-1.5">
                  <FaMapMarkerAlt className="text-xs" />
                  <span>VISIT SHOWROOM</span>
                </span>
                <div className="absolute inset-0 bg-white/30 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex items-center gap-2 lg:hidden">
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="p-2 text-[#C89B5C] border border-[#C89B5C]/30 rounded-full bg-[#181818]"
                aria-label="Call"
              >
                <FaPhoneAlt className="text-sm" />
              </a>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 text-white focus:outline-none rounded-lg bg-[#181818] border border-white/10"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <FaTimes className="text-xl text-[#C89B5C]" /> : <FaBars className="text-xl text-white" />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer Navigation Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[100] lg:hidden bg-[#0B0B0B] flex flex-col p-5 overflow-hidden"
          >
            {/* Mobile Drawer Top Header with Brand & Prominent Close (X) Button */}
            <div className="flex items-center justify-between pb-4 border-b border-[#C89B5C]/25 flex-shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full border border-[#C89B5C]/50 flex items-center justify-center bg-[#1C1712] text-[#C89B5C] font-serif-luxury font-bold text-base shadow-[0_0_12px_rgba(200,155,92,0.2)]">
                  V
                </div>
                <div className="flex flex-col">
                  <span className="font-serif-luxury font-bold text-sm tracking-wide text-white">
                    V INTERIOR <span className="text-[#C89B5C]">GALLERY</span>
                  </span>
                  <span className="text-[10px] text-[#C89B5C] font-serif-luxury">వి ఇంటీరియర్ గ్యాలరీ</span>
                </div>
              </div>

              {/* Explicit Mobile Menu Close Button (X) */}
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="w-10 h-10 rounded-full bg-[#1C1712] border border-[#C89B5C]/50 text-[#C89B5C] hover:bg-[#C89B5C] hover:text-black flex items-center justify-center transition-all shadow-[0_0_15px_rgba(200,155,92,0.2)] active:scale-95"
                aria-label="Close menu"
              >
                <FaTimes className="text-lg" />
              </button>
            </div>

            {/* Header Telugu Welcome Location */}
            <div className="my-3 p-3 rounded-xl border border-[#C89B5C]/20 bg-[#141414] flex-shrink-0">
              <p className="text-[#C89B5C] font-serif-luxury text-xs font-semibold">వి ఇంటీరియర్ గ్యాలరీ - కొంపల్లి</p>
              <p className="text-[11px] text-gray-400 font-sans-body mt-0.5">
                Opposite Shree Convention, Ruby Block, Kompally, Hyderabad
              </p>
            </div>

            {/* Mobile Nav Links list with independent smooth scrolling */}
            <div className="flex-1 overflow-y-auto space-y-2 py-1 pr-1 my-1">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className="w-full flex items-center justify-between p-3.5 rounded-xl text-left border border-white/5 bg-[#141414] hover:border-[#C89B5C]/40 hover:bg-[#C89B5C]/10 transition-all active:scale-[0.99]"
                >
                  <span className="text-sm font-btn font-semibold text-white">{link.label}</span>
                  <span className="text-xs text-[#C89B5C] font-serif-luxury">{link.telugu}</span>
                </button>
              ))}
            </div>

            {/* Mobile Bottom Contact CTAs */}
            <div className="flex-shrink-0 pt-4 border-t border-white/10 space-y-2.5">
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-gradient-to-r from-[#C89B5C] via-[#D8AD6E] to-[#C89B5C] text-[#0B0B0B] font-btn font-bold rounded-xl text-xs uppercase tracking-wider shadow-lg"
              >
                <FaPhoneAlt />
                <span>Call 08008886000 Now</span>
              </a>
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappPhone}?text=${encodeURIComponent('Hello V Interior Gallery, I want to inquire about furniture collections.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-[#25D366] text-white font-btn font-bold rounded-xl text-xs uppercase tracking-wider shadow-lg"
              >
                <FaWhatsapp className="text-base" />
                <span>WhatsApp Inquiry</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

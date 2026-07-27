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
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden bg-black/80 backdrop-blur-2xl flex flex-col pt-24 px-6 pb-8"
          >
            {/* Header Telugu Welcome */}
            <div className="mb-6 p-4 rounded-xl border border-[#C89B5C]/20 bg-[#161616]">
              <p className="text-[#C89B5C] font-serif-luxury text-sm font-medium">వి ఇంటీరియర్ గ్యాలరీ - కొంపల్లి</p>
              <p className="text-xs text-gray-400 font-sans-body mt-1">
                Opposite Shree Convention, Ruby Block, Kompally, Hyderabad
              </p>
            </div>

            {/* Mobile Nav Links list */}
            <div className="flex flex-col gap-2 overflow-y-auto max-h-[55vh] pr-2">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className="flex items-center justify-between p-3 rounded-lg text-left border border-white/5 hover:border-[#C89B5C]/30 hover:bg-[#C89B5C]/10 transition-all"
                >
                  <span className="text-base font-btn font-medium text-white">{link.label}</span>
                  <span className="text-xs text-[#C89B5C] font-serif-luxury">{link.telugu}</span>
                </button>
              ))}
            </div>

            {/* Mobile Bottom Contact CTAs */}
            <div className="mt-auto pt-6 border-t border-white/10 flex flex-col gap-3">
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="flex items-center justify-center gap-2 py-3 px-4 bg-gradient-to-r from-[#C89B5C] to-[#8B5E3C] text-black font-btn font-bold rounded-xl text-sm shadow-lg"
              >
                <FaPhoneAlt />
                <span>Call 08008886000 Now</span>
              </a>
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappPhone}?text=${encodeURIComponent('Hello V Interior Gallery, I want to inquire about furniture collections.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 px-4 bg-[#25D366] text-white font-btn font-bold rounded-xl text-sm shadow-lg"
              >
                <FaWhatsapp className="text-lg" />
                <span>WhatsApp Inquiry</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

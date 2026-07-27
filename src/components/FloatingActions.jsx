import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaWhatsapp, FaPhoneAlt, FaChevronUp } from 'react-icons/fa';
import { COMPANY_INFO } from '../data/furnitureData';

export default function FloatingActions() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappMsg = "Hello V Interior Gallery! I would like to inquire about your furniture collections and showroom location in Kompally Hyderabad.";

  return (
    <>
      {/* Fixed Bottom-Right Action Cluster - Desktop Floating, Mobile Above Bottom Bar */}
      <div className="floating-action-cluster fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-40 flex flex-col items-end gap-3 pointer-events-auto">
        
        {/* Back to top button */}
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              onClick={scrollToTop}
              data-cursor="TOP"
              className="w-11 h-11 rounded-full bg-[#181818] border border-white/20 text-[#C89B5C] hover:bg-[#C89B5C] hover:text-black flex items-center justify-center shadow-2xl transition-all"
              aria-label="Back to Top"
            >
              <FaChevronUp className="text-sm" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Floating WhatsApp Action Button (Hidden on Mobile as Mobile has dedicated bottom bar) */}
        <a
          href={`https://wa.me/${COMPANY_INFO.whatsappPhone}?text=${encodeURIComponent(whatsappMsg)}`}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="WHATSAPP"
          className="hidden sm:flex group relative items-center gap-2 px-4 py-3 rounded-full bg-[#25D366] text-white font-btn font-bold text-xs shadow-[0_0_30px_rgba(37,211,102,0.4)] hover:shadow-[0_0_40px_rgba(37,211,102,0.8)] hover:scale-105 transition-all duration-300"
        >
          <FaWhatsapp className="text-xl animate-pulse" />
          <span className="font-semibold">WhatsApp Inquiry</span>
          <span className="w-2.5 h-2.5 rounded-full bg-white animate-ping absolute top-1 right-1" />
        </a>
      </div>

      {/* Mobile Bottom Fixed Bar for Instant Calls */}
      <div className="floating-action-cluster sm:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#0B0B0B]/95 backdrop-blur-xl border-t border-[#C89B5C]/30 p-2.5 flex items-center gap-2">
        <a
          href={`tel:${COMPANY_INFO.phone}`}
          className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#C89B5C] to-[#E2C498] text-[#0B0B0B] font-btn font-bold text-xs uppercase flex items-center justify-center gap-2 shadow-lg"
        >
          <FaPhoneAlt /> Call 08008886000
        </a>
        <a
          href={`https://wa.me/${COMPANY_INFO.whatsappPhone}?text=${encodeURIComponent(whatsappMsg)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="py-3 px-4 rounded-xl bg-[#25D366] text-white font-btn font-bold text-xs flex items-center justify-center"
        >
          <FaWhatsapp className="text-lg" />
        </a>
      </div>
    </>
  );
}

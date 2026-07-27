import React from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight, FaMapMarkerAlt, FaStar, FaWhatsapp, FaChevronDown, FaShieldAlt } from 'react-icons/fa';
import HeroThreeBackground from './HeroThreeBackground';
import { HERO_STATS, COMPANY_INFO } from '../data/furnitureData';

export default function Hero({ onExploreClick, onVisitClick }) {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#0B0B0B]">
      {/* 1. Three.js Animated Particles & Geometric Rings */}
      <HeroThreeBackground />

      {/* 2. Luxury Hero Background Visual Overlay */}
      <div className="absolute inset-0 z-0">
        {/* Subtle Ambient Video / HD Luxury Interior Background */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-25 scale-105 transition-transform duration-10000 ease-out"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop')`
          }}
        />

        {/* Gradient overlays for readability and luxury vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/70 to-[#0B0B0B]/90" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#0B0B0B]/50 to-[#0B0B0B]" />

        {/* Golden Radial Glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C89B5C]/15 rounded-full blur-[160px] pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col justify-between min-h-[calc(100vh-8rem)]">
        
        {/* Top Telugu Badge */}
        <div className="flex justify-center pt-4">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#C89B5C]/30 bg-[#161616]/80 backdrop-blur-md shadow-[0_0_20px_rgba(200,155,92,0.15)]"
          >
            <span className="w-2 h-2 rounded-full bg-[#C89B5C] animate-ping" />
            <span className="text-xs font-serif-luxury text-[#C89B5C] tracking-wide font-medium">
              వి ఇంటీరియర్ గ్యాలరీ • కొంపల్లి, హైదరాబాద్
            </span>
            <span className="text-[10px] uppercase tracking-wider font-btn text-white/70 border-l border-white/10 pl-2 hidden sm:inline">
              Luxury Furniture Showroom
            </span>
          </motion.div>
        </div>

        {/* Main Center Content */}
        <div className="my-auto py-8 text-center flex flex-col items-center">
          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-serif-luxury font-medium tracking-tight text-white leading-[1.1] max-w-5xl"
          >
            Design Spaces <br className="hidden sm:inline" />
            <span className="italic font-light text-gold-gradient">That Inspire.</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="mt-6 text-base sm:text-lg md:text-xl text-[#A1A1A1] font-sans-body max-w-2xl leading-relaxed font-light"
          >
            Hyderabad’s flagship destination for luxury sofas, handcrafted dining tables, custom wardrobes, executive suites & bespoke interior design.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4 sm:gap-6"
          >
            {/* Primary Button */}
            <button
              onClick={onExploreClick}
              data-cursor="DISCOVER"
              className="group relative overflow-hidden px-8 py-4 rounded-full bg-gradient-to-r from-[#C89B5C] via-[#D8AD6E] to-[#C89B5C] text-[#0B0B0B] font-btn text-xs sm:text-sm font-bold tracking-widest uppercase shadow-[0_0_30px_rgba(200,155,92,0.4)] hover:shadow-[0_0_50px_rgba(200,155,92,0.7)] transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <span className="relative z-10 flex items-center gap-3">
                <span>EXPLORE COLLECTION</span>
                <FaArrowRight className="group-hover:translate-x-1.5 transition-transform duration-300" />
              </span>
              <div className="absolute inset-0 bg-white/30 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </button>

            {/* Secondary Button - Showroom Visit */}
            <button
              onClick={onVisitClick}
              data-cursor="MAPS"
              className="group px-7 py-4 rounded-full border border-[#C89B5C]/40 bg-[#161616]/70 backdrop-blur-md text-white hover:text-[#C89B5C] font-btn text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-300 hover:border-[#C89B5C] hover:bg-[#C89B5C]/10 flex items-center gap-2.5"
            >
              <FaMapMarkerAlt className="text-[#C89B5C] group-hover:scale-110 transition-transform" />
              <span>VISIT KOMPALLY SHOWROOM</span>
            </button>

            {/* Direct WhatsApp Instant Inquiry */}
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappPhone}?text=${encodeURIComponent('Hello V Interior Gallery! I am interested in exploring furniture collections for my home in Hyderabad.')}`}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="CHAT"
              className="p-4 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all duration-300 flex items-center justify-center"
              aria-label="WhatsApp Inquiry"
            >
              <FaWhatsapp className="text-xl" />
            </a>
          </motion.div>

          {/* Quick Assurance Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="mt-8 flex items-center justify-center gap-6 text-xs text-[#A1A1A1] font-btn"
          >
            <div className="flex items-center gap-1.5">
              <FaShieldAlt className="text-[#C89B5C]" />
              <span>10-Year Frame Warranty</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-white/20" />
            <div className="flex items-center gap-1.5">
              <FaStar className="text-yellow-400" />
              <span>3.8 ★ (80+ Verified Reviews)</span>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section: Animated Floating Stats Bar & Scroll Prompt */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1 }}
          className="w-full pt-6 border-t border-white/10"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 items-center">
            {HERO_STATS.map((stat, idx) => (
              <div key={idx} className="glass-card p-4 rounded-2xl border border-white/5 hover:border-[#C89B5C]/30 transition-all duration-300 text-center sm:text-left group">
                <div className="flex items-baseline justify-center sm:justify-start gap-1">
                  <span className="text-2xl sm:text-3xl md:text-4xl font-serif-luxury font-bold text-white group-hover:text-[#C89B5C] transition-colors">
                    {stat.value}
                  </span>
                  <span className="text-xl font-bold text-[#C89B5C]">{stat.suffix}</span>
                </div>
                <div className="text-xs font-btn tracking-wider font-semibold text-gray-200 mt-1">
                  {stat.label}
                </div>
                <div className="text-[10px] text-[#A1A1A1] font-sans-body">
                  {stat.rating || stat.text}
                </div>
              </div>
            ))}
          </div>

          {/* Centered Scroll Indicator */}
          <div className="flex justify-center mt-6">
            <button
              onClick={onExploreClick}
              className="flex flex-col items-center gap-2 text-xs font-btn text-[#A1A1A1] hover:text-[#C89B5C] transition-colors"
            >
              <span className="tracking-widest uppercase text-[10px]">SCROLL TO EXPLORE</span>
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="w-6 h-10 rounded-full border border-white/20 flex items-center justify-center"
              >
                <FaChevronDown className="text-xs text-[#C89B5C]" />
              </motion.div>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

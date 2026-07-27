import React from 'react';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaAward, FaMapMarkerAlt, FaCompass } from 'react-icons/fa';
import { HERO_STATS, COMPANY_INFO } from '../data/furnitureData';

export default function AboutSection({ onVisitClick }) {
  const highlights = [
    "Over 10,000+ sq. ft. multi-story luxury showroom in Kompally",
    "Handcrafted teak wood, marble tops, and premium Italian leathers",
    "Personalized 3D architectural spatial renders prior to delivery",
    "White-glove installation with 10-year structural warranty"
  ];

  return (
    <section id="about" className="py-24 bg-[#0B0B0B] relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-[#C89B5C]/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Visual Stack & Showroom Photo */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Main Showroom Image Frame */}
            <div className="relative rounded-3xl overflow-hidden border border-[#C89B5C]/30 glass-card-gold p-2 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&auto=format&fit=crop"
                alt="V Interior Gallery Showroom Kompally"
                className="w-full h-[450px] sm:h-[520px] object-cover rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/80 via-transparent to-transparent" />
            </div>

            {/* Floating Experience Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="absolute -bottom-6 -right-2 sm:right-6 glass-card-gold p-6 rounded-2xl border border-[#C89B5C]/50 shadow-[0_10px_30px_rgba(200,155,92,0.3)] backdrop-blur-xl max-w-xs"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#C89B5C] text-[#0B0B0B] flex items-center justify-center font-serif-luxury font-bold text-2xl">
                  <FaAward />
                </div>
                <div>
                  <div className="text-2xl font-serif-luxury font-bold text-white">10+ Years</div>
                  <div className="text-xs font-btn text-[#C89B5C] tracking-wider uppercase">Hyderabad Excellence</div>
                </div>
              </div>
            </motion.div>

            {/* Floating Telugu Tagline Badge */}
            <div className="absolute top-6 left-6 px-4 py-2 rounded-full bg-[#0B0B0B]/80 backdrop-blur-md border border-[#C89B5C]/40 text-xs font-serif-luxury text-[#C89B5C] font-semibold">
              వి ఇంటీరియర్ గ్యాలరీ - కొంపల్లి
            </div>
          </motion.div>

          {/* Right Column: Narrative Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center"
          >
            <div className="flex items-center gap-2 text-xs font-btn tracking-[0.2em] text-[#C89B5C] uppercase mb-3">
              <FaCompass />
              <span>BESPOKE FURNITURE SHOWROOM</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-serif-luxury font-medium text-white leading-tight">
              Welcome to <br />
              <span className="italic text-gold-gradient font-light">V Interior Gallery</span>
            </h2>

            <div className="text-sm font-serif-luxury text-[#C89B5C] mt-2 mb-6">
              వి ఇంటీరియర్ గ్యాలరీ కి సుస్వాగతం
            </div>

            <p className="text-sm sm:text-base text-gray-300 font-sans-body font-light leading-relaxed mb-6">
              We bring elegance, comfort, and quality together through our premium furniture collections and interior solutions. Every product is carefully selected to transform your living space into a modern masterpiece.
            </p>

            {/* Key Bullet Highlights */}
            <div className="space-y-3 mb-8">
              {highlights.map((point, idx) => (
                <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-gray-300 font-sans-body">
                  <FaCheckCircle className="text-[#C89B5C] text-base mt-0.5 flex-shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            {/* Counter Grid */}
            <div className="grid grid-cols-3 gap-4 p-4 rounded-2xl bg-[#141414] border border-white/10 mb-8">
              {HERO_STATS.slice(0, 3).map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-xl sm:text-2xl font-serif-luxury font-bold text-gold-gradient">
                    {stat.value}{stat.suffix}
                  </div>
                  <div className="text-[10px] sm:text-xs font-btn text-gray-400 mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Visit Showroom CTA */}
            <div className="flex items-center gap-4">
              <button
                onClick={onVisitClick}
                className="px-8 py-4 rounded-full bg-gradient-to-r from-[#C89B5C] to-[#E2C498] text-[#0B0B0B] font-btn font-bold text-xs uppercase tracking-widest hover:shadow-[0_0_30px_rgba(200,155,92,0.5)] transition-all flex items-center gap-2"
              >
                <FaMapMarkerAlt />
                <span>Visit Kompally Showroom</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

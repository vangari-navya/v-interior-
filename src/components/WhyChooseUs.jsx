import React from 'react';
import { motion } from 'framer-motion';
import { FaCrown, FaTag, FaUserTie, FaMagic, FaTruck, FaHeadset } from 'react-icons/fa';
import { WHY_CHOOSE_US } from '../data/furnitureData';

export default function WhyChooseUs() {
  const icons = [
    <FaCrown className="text-xl text-[#C89B5C]" />,
    <FaTag className="text-xl text-[#C89B5C]" />,
    <FaUserTie className="text-xl text-[#C89B5C]" />,
    <FaMagic className="text-xl text-[#C89B5C]" />,
    <FaTruck className="text-xl text-[#C89B5C]" />,
    <FaHeadset className="text-xl text-[#C89B5C]" />
  ];

  return (
    <section id="why-us" className="py-24 bg-[#0B0B0B] relative overflow-hidden">
      {/* Subtle Background Radial Pattern */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#C89B5C]/5 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1A1A1A] border border-[#C89B5C]/30 text-xs font-btn tracking-widest text-[#C89B5C] uppercase mb-4">
            <span>UNMATCHED CRAFTSMANSHIP & STANDARDS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif-luxury font-medium text-white">
            Why Choose <span className="italic text-gold-gradient font-light">V Interior Gallery</span>
          </h2>
          <p className="text-sm font-serif-luxury text-[#C89B5C] mt-2">
            ఎందుకు ఎంచుకోవాలి వి ఇంటీరియర్ గ్యాలరీ
          </p>
          <p className="mt-4 text-sm sm:text-base text-[#A1A1A1] font-sans-body font-light leading-relaxed">
            We blend artisanal heritage with modern luxury to give your home Hyderabad’s finest furniture experience.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative">
          {/* Vertical Glowing Connecting Line for Desktop */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#8B5E3C] via-[#C89B5C] to-[#8B5E3C] opacity-40 shadow-[0_0_15px_#C89B5C]" />

          <div className="space-y-12 lg:space-y-16">
            {WHY_CHOOSE_US.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, delay: index * 0.1 }}
                  className={`flex flex-col lg:flex-row items-center ${
                    isEven ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  {/* Content Box */}
                  <div className="w-full lg:w-1/2 p-2 sm:p-4">
                    <div
                      data-cursor="QUALITY"
                      className={`glass-card-gold p-6 sm:p-8 rounded-3xl border border-[#C89B5C]/20 hover:border-[#C89B5C]/60 transition-all duration-300 relative group shadow-xl ${
                        isEven ? 'lg:ml-auto lg:max-w-xl' : 'lg:mr-auto lg:max-w-xl'
                      }`}
                    >
                      {/* Top number badge */}
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-3xl font-serif-luxury font-bold text-gold-gradient">
                          {item.num}
                        </span>
                        <div className="w-12 h-12 rounded-2xl bg-[#0B0B0B] border border-[#C89B5C]/30 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                          {icons[index]}
                        </div>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-serif-luxury font-semibold text-white mb-1 group-hover:text-[#C89B5C] transition-colors">
                        {item.title}
                      </h3>
                      <h4 className="text-xs font-btn tracking-wider text-[#C89B5C] uppercase mb-3">
                        {item.subtitle}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#A1A1A1] font-sans-body leading-relaxed font-light">
                        {item.desc}
                      </p>

                      {/* Golden border glow on hover */}
                      <div className="absolute inset-0 rounded-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-[#C89B5C]/40 shadow-[0_0_25px_rgba(200,155,92,0.2)]" />
                    </div>
                  </div>

                  {/* Center Node Marker for Desktop */}
                  <div className="hidden lg:flex items-center justify-center w-12 h-12 rounded-full bg-[#0B0B0B] border-2 border-[#C89B5C] z-10 shadow-[0_0_20px_#C89B5C] text-xs font-bold text-[#C89B5C] my-4 lg:my-0">
                    {item.num}
                  </div>

                  {/* Empty Spacer */}
                  <div className="hidden lg:block lg:w-1/2" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight, FaGem } from 'react-icons/fa';
import { CATEGORIES } from '../data/furnitureData';

export default function FeaturedCategories({ onSelectCategory }) {
  return (
    <section id="categories" className="py-24 bg-[#0B0B0B] relative overflow-hidden">
      {/* Ambient background decoration */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#C89B5C]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-[#8B5E3C]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-btn tracking-[0.2em] text-[#C89B5C] uppercase mb-3">
              <FaGem className="text-xs" />
              <span>CURATED SPATIAL COLLECTIONS</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif-luxury font-medium text-white">
              Featured <span className="italic text-gold-gradient font-light">Categories</span>
            </h2>
            <p className="text-sm font-serif-luxury text-[#C89B5C] mt-1">
              వి ఇంటీరియర్ గ్యాలరీ - ప్రత్యేక ఫర్నిచర్ కలెక్షన్స్
            </p>
          </div>
          <p className="text-sm text-[#A1A1A1] font-sans-body max-w-md font-light leading-relaxed">
            Handcrafted with architectural precision, premium woods, and Italian upholstery to create spaces of timeless luxury.
          </p>
        </div>

        {/* Categories Grid - Luxury Asymmetric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {CATEGORIES.map((cat, index) => {
            const isFeaturedLarge = index === 0 || index === 3;
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onClick={() => onSelectCategory(cat.id)}
                data-cursor="EXPLORE"
                className={`group relative rounded-3xl overflow-hidden cursor-pointer border border-white/10 bg-[#161616] hover:border-[#C89B5C]/60 transition-all duration-500 shadow-2xl ${
                  isFeaturedLarge ? 'lg:col-span-2 min-h-[380px]' : 'min-h-[340px]'
                }`}
              >
                {/* Background Image with Hover Zoom */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110"
                  style={{ backgroundImage: `url('${cat.image}')` }}
                />

                {/* Dark Luxury Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/50 to-transparent group-hover:via-[#0B0B0B]/40 transition-colors duration-500" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />

                {/* Top Badge & Subtitle */}
                <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-10">
                  <span className="px-3 py-1 rounded-full text-[11px] font-btn font-semibold tracking-wider text-[#C89B5C] bg-[#0B0B0B]/80 backdrop-blur-md border border-[#C89B5C]/30">
                    {cat.itemCount}
                  </span>
                  <span className="text-xs font-serif-luxury font-medium text-white/80 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                    From {cat.startingPrice}
                  </span>
                </div>

                {/* Bottom Content Area */}
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 z-10 flex flex-col justify-end">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-serif-luxury text-[#C89B5C] font-semibold">
                      {cat.teluguTitle}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C89B5C]" />
                    <span className="text-xs text-gray-300 font-btn uppercase tracking-wider">
                      {cat.subtitle.split('&')[0]}
                    </span>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-serif-luxury font-bold text-white group-hover:text-[#C89B5C] transition-colors duration-300">
                    {cat.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-300 font-sans-body font-light line-clamp-2 mt-2 max-w-xl">
                    {cat.description}
                  </p>

                  {/* Popular items tags */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {cat.popularItems.map((item, idx) => (
                      <span key={idx} className="text-[10px] font-btn text-gray-300 bg-white/10 backdrop-blur-sm px-2.5 py-0.5 rounded-md border border-white/5">
                        {item}
                      </span>
                    ))}
                  </div>

                  {/* Action CTA Link */}
                  <div className="mt-6 flex items-center gap-3 text-xs font-btn font-semibold tracking-widest text-[#C89B5C] uppercase group-hover:text-white transition-colors">
                    <span>Explore Collection</span>
                    <div className="w-8 h-8 rounded-full bg-[#C89B5C]/20 border border-[#C89B5C]/40 flex items-center justify-center group-hover:bg-[#C89B5C] group-hover:text-[#0B0B0B] transition-all duration-300">
                      <FaArrowRight className="text-xs group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                </div>

                {/* Hover Glow Border Effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none border-2 border-[#C89B5C]/50 rounded-3xl" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

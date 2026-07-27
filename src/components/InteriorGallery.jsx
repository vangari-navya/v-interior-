import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaExpand, FaMapMarkerAlt, FaTimes, FaCamera } from 'react-icons/fa';
import { GALLERY_ITEMS } from '../data/furnitureData';

export default function InteriorGallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxImage, setLightboxImage] = useState(null);

  const filterTabs = ['All', 'Living', 'Bedroom', 'Office', 'Dining', 'Decor'];

  const filteredItems = activeFilter === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category.toLowerCase() === activeFilter.toLowerCase());

  return (
    <section id="gallery" className="py-24 bg-[#0B0B0B] relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-[#8B5E3C]/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-btn tracking-[0.2em] text-[#C89B5C] uppercase mb-3">
              <FaCamera />
              <span>HYDERABAD VILLA & HOME PORTFOLIO</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif-luxury font-medium text-white">
              Interior <span className="italic text-gold-gradient font-light">Gallery</span>
            </h2>
            <p className="text-sm font-serif-luxury text-[#C89B5C] mt-1">
              వి ఇంటీరియర్ గ్యాలరీ వర్క్స్
            </p>
          </div>
          <p className="text-sm text-[#A1A1A1] font-sans-body max-w-md font-light leading-relaxed">
            Explore real interior design projects completed across Jubilee Hills, Gachibowli, Banjara Hills, and Kompally.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveFilter(tab)}
                data-cursor={tab.toUpperCase()}
                className={`px-5 py-2 rounded-full text-xs font-btn font-semibold tracking-wider transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-[#C89B5C] text-[#0B0B0B] shadow-[0_0_15px_rgba(200,155,92,0.4)]'
                    : 'bg-[#141414] text-gray-400 border border-white/10 hover:text-white hover:border-[#C89B5C]/30'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Pinterest-Style Masonry Grid */}
        <motion.div
          layout
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                onClick={() => setLightboxImage(item)}
                data-cursor="ZOOM"
                className="group relative rounded-3xl overflow-hidden cursor-pointer border border-white/10 bg-[#161616] break-inside-avoid shadow-xl hover:border-[#C89B5C]/50 transition-all duration-500"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/30 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300" />

                {/* Floating Expand Icon */}
                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <FaExpand className="text-sm text-[#C89B5C]" />
                </div>

                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                  <div className="flex items-center gap-1.5 text-[11px] font-btn text-[#C89B5C] font-semibold mb-1">
                    <FaMapMarkerAlt className="text-xs" />
                    <span>{item.location}</span>
                  </div>

                  <h3 className="text-lg font-serif-luxury font-bold text-white group-hover:text-[#C89B5C] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs text-gray-300 font-sans-body font-light line-clamp-2 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxImage && (
          <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxImage(null)}
              className="fixed inset-0 bg-black/90 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              className="relative max-w-4xl w-full max-h-[90vh] bg-[#141414] border border-[#C89B5C]/30 rounded-3xl overflow-hidden shadow-2xl z-10 my-auto flex flex-col"
            >
              <button
                onClick={() => setLightboxImage(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-[#C89B5C] hover:text-black transition-colors"
              >
                <FaTimes />
              </button>

              <div className="relative max-h-[70vh] bg-black overflow-hidden flex items-center justify-center">
                <img
                  src={lightboxImage.image}
                  alt={lightboxImage.title}
                  className="max-h-[70vh] w-auto object-contain"
                />
              </div>

              <div className="p-6 bg-[#0B0B0B]">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-btn text-[#C89B5C] font-semibold flex items-center gap-1">
                    <FaMapMarkerAlt /> {lightboxImage.location}
                  </span>
                  <span className="text-xs font-btn text-gray-400 uppercase">{lightboxImage.category}</span>
                </div>
                <h3 className="text-xl font-serif-luxury font-bold text-white">{lightboxImage.title}</h3>
                <p className="text-xs text-gray-300 font-sans-body mt-2">{lightboxImage.desc}</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

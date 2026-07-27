import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaStar, FaEye, FaWhatsapp, FaCouch } from 'react-icons/fa';
import { SHOWCASE_PRODUCTS, COMPANY_INFO } from '../data/furnitureData';
import ProductModal from './ProductModal';

export default function FurnitureShowcase({ activeCategoryFilter, onFilterChange }) {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const categories = ['All', 'Sofas', 'Dining Tables', 'Beds', 'TV Units', 'Wardrobes', 'Office Chairs'];

  const filteredProducts = activeCategoryFilter && activeCategoryFilter !== 'All'
    ? SHOWCASE_PRODUCTS.filter(p => p.category.toLowerCase() === activeCategoryFilter.toLowerCase() || activeCategoryFilter.toLowerCase().includes(p.category.toLowerCase().split(' ')[0]))
    : SHOWCASE_PRODUCTS;

  return (
    <section id="showcase" className="py-24 bg-[#0B0B0B] relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C89B5C]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-btn tracking-[0.2em] text-[#C89B5C] uppercase mb-3">
              <FaCouch />
              <span>LUXURY SHOWROOM COLLECTION</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif-luxury font-medium text-white">
              Furniture <span className="italic text-gold-gradient font-light">Showcase</span>
            </h2>
            <p className="text-sm font-serif-luxury text-[#C89B5C] mt-1">
              హైదరాబాద్‌లోని ప్రముఖ కలెక్షన్
            </p>
          </div>
          <p className="text-sm text-[#A1A1A1] font-sans-body max-w-md font-light leading-relaxed">
            Touch, test, and experience over 1000+ luxury furniture pieces at our Kompally showroom or order custom tailored designs.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {categories.map((cat) => {
            const isActive = (activeCategoryFilter || 'All').toLowerCase() === cat.toLowerCase();
            return (
              <button
                key={cat}
                onClick={() => onFilterChange(cat)}
                data-cursor={cat.toUpperCase()}
                className={`px-5 py-2.5 rounded-full text-xs font-btn font-semibold tracking-wider transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-gradient-to-r from-[#C89B5C] to-[#E2C498] text-[#0B0B0B] shadow-[0_0_20px_rgba(200,155,92,0.4)]'
                    : 'bg-[#181818] text-gray-300 border border-white/10 hover:border-[#C89B5C]/40 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Product Cards Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                data-cursor="VIEW"
                className="group glass-card rounded-3xl overflow-hidden border border-white/10 hover:border-[#C89B5C]/50 transition-all duration-500 flex flex-col justify-between"
              >
                {/* Product Image Area */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#161616]">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-transparent opacity-80" />

                  {/* Badge */}
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#C89B5C] text-[#0B0B0B] text-[10px] font-btn font-bold uppercase tracking-wider">
                    {product.badge}
                  </div>

                  {/* Quick View Button on Image */}
                  <button
                    onClick={() => setSelectedProduct(product)}
                    className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[#C89B5C] hover:text-black"
                  >
                    <FaEye className="text-sm" />
                  </button>

                  {/* Rating Pill */}
                  <div className="absolute bottom-4 left-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-xs text-white font-btn">
                    <FaStar className="text-yellow-400 text-xs" />
                    <span>{product.rating}</span>
                    <span className="text-gray-400">({product.reviews})</span>
                  </div>
                </div>

                {/* Info Content */}
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="text-[11px] font-btn tracking-widest text-[#C89B5C] uppercase mb-1">
                      {product.category}
                    </div>
                    <h3 className="text-xl font-serif-luxury font-bold text-white group-hover:text-[#C89B5C] transition-colors mb-2">
                      {product.title}
                    </h3>
                    <p className="text-xs text-gray-400 font-sans-body line-clamp-2 font-light leading-relaxed mb-4">
                      {product.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between mt-auto">
                    <div>
                      <span className="text-xs text-gray-400 block font-btn">Starting From</span>
                      <span className="text-lg font-serif-luxury font-bold text-gold-gradient">
                        {product.price}
                      </span>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => setSelectedProduct(product)}
                        className="px-4 py-2 rounded-full border border-[#C89B5C]/30 text-xs font-btn text-[#C89B5C] hover:bg-[#C89B5C]/10 transition-colors"
                      >
                        Details
                      </button>
                      <a
                        href={`https://wa.me/${COMPANY_INFO.whatsappPhone}?text=${encodeURIComponent(`Hi V Interior Gallery, I want to inquire about "${product.title}" (${product.price}).`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-full bg-[#25D366]/20 border border-[#25D366]/40 text-[#25D366] hover:bg-[#25D366] hover:text-white transition-colors"
                        aria-label="WhatsApp Inquiry"
                      >
                        <FaWhatsapp className="text-base" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Detail Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </section>
  );
}

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaWhatsapp, FaStar, FaRulerCombined, FaLayerGroup, FaShieldAlt, FaPhoneAlt } from 'react-icons/fa';
import { COMPANY_INFO } from '../data/furnitureData';

export default function ProductModal({ product, onClose }) {
  if (!product) return null;

  const [activeImage, setActiveImage] = useState(product.image);

  const whatsappMsg = `Hello V Interior Gallery! I am interested in inquiring about "${product.title}" (${product.price}). Please share availability and customization options for my home in Hyderabad.`;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl bg-[#141414] border border-[#C89B5C]/30 rounded-3xl overflow-hidden shadow-[0_0_60px_rgba(0,0,0,0.9)] z-10 my-auto"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 border border-white/20 text-white flex items-center justify-center hover:bg-[#C89B5C] hover:text-black transition-colors"
          >
            <FaTimes className="text-lg" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Left: Product Images */}
            <div className="p-6 bg-[#0B0B0B] flex flex-col justify-between border-b md:border-b-0 md:border-r border-white/10">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 shadow-xl mb-4">
                <img
                  src={activeImage}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#C89B5C] text-[#0B0B0B] text-xs font-btn font-bold">
                  {product.badge}
                </div>
              </div>

              {/* Gallery Thumbnails */}
              {product.gallery && product.gallery.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {product.gallery.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImage(img)}
                      className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all ${
                        activeImage === img ? 'border-[#C89B5C] scale-105' : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {/* Guarantee Pill */}
              <div className="mt-4 p-3 rounded-xl bg-[#1A1A1A] border border-[#C89B5C]/20 flex items-center gap-3 text-xs text-[#A1A1A1]">
                <FaShieldAlt className="text-lg text-[#C89B5C]" />
                <div>
                  <p className="text-white font-semibold">10-Year Structural Warranty</p>
                  <p className="text-[10px]">Free home measurement in Hyderabad</p>
                </div>
              </div>
            </div>

            {/* Right: Specs & Actions */}
            <div className="p-6 md:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-btn text-[#C89B5C] tracking-wider uppercase mb-1">
                  <span>{product.category}</span>
                  <span>•</span>
                  <span className="flex items-center text-yellow-400 gap-1">
                    <FaStar className="text-xs" /> {product.rating} ({product.reviews} reviews)
                  </span>
                </div>

                <h3 className="text-2xl md:text-3xl font-serif-luxury font-bold text-white mb-2">
                  {product.title}
                </h3>
                <p className="text-xs text-[#C89B5C] font-serif-luxury mb-4">{product.subtitle}</p>

                <div className="text-2xl font-serif-luxury font-bold text-gold-gradient mb-6">
                  {product.price} <span className="text-xs font-btn font-normal text-gray-400">(Customizable)</span>
                </div>

                <p className="text-xs sm:text-sm text-gray-300 font-sans-body font-light leading-relaxed mb-6">
                  {product.description}
                </p>

                {/* Specs List */}
                <div className="space-y-3 mb-6 p-4 rounded-2xl bg-[#0B0B0B] border border-white/5 text-xs">
                  <div className="flex items-center gap-3 text-gray-300">
                    <FaRulerCombined className="text-[#C89B5C]" />
                    <span className="text-gray-400 font-btn">Dimensions:</span>
                    <span className="text-white font-medium">{product.dimensions}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-300">
                    <FaLayerGroup className="text-[#C89B5C]" />
                    <span className="text-gray-400 font-btn">Material & Finish:</span>
                    <span className="text-white font-medium">{product.material}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/10">
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappPhone}?text=${encodeURIComponent(whatsappMsg)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3.5 px-4 rounded-full bg-[#25D366] text-white font-btn font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#20ba5a] transition-colors shadow-lg"
                >
                  <FaWhatsapp className="text-lg" />
                  <span>INQUIRE ON WHATSAPP</span>
                </a>
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="py-3.5 px-6 rounded-full border border-[#C89B5C]/40 text-[#C89B5C] hover:bg-[#C89B5C]/10 font-btn font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
                >
                  <FaPhoneAlt />
                  <span>CALL SHOWROOM</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

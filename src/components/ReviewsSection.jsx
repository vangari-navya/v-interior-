import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaStar, FaQuoteLeft, FaGoogle, FaCheckCircle, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { REVIEWS, COMPANY_INFO } from '../data/furnitureData';

export default function ReviewsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % REVIEWS.length);
  };

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  const activeReview = REVIEWS[currentIndex];

  return (
    <section id="reviews" className="py-24 bg-[#0B0B0B] relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-[#C89B5C]/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          {/* Google Rating Banner */}
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-[#181818] border border-[#C89B5C]/30 text-xs font-btn text-white mb-4 shadow-lg">
            <FaGoogle className="text-red-500 text-sm" />
            <span className="font-semibold text-[#C89B5C]">Google Rating: {COMPANY_INFO.rating} ★</span>
            <span className="text-gray-400">({COMPANY_INFO.reviewCount}+ Verified Reviews)</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-serif-luxury font-medium text-white">
            Customer <span className="italic text-gold-gradient font-light">Testimonials</span>
          </h2>
          <p className="text-sm font-serif-luxury text-[#C89B5C] mt-2">
            ఖాతాదారుల అనుభవాలు - వి ఇంటీరియర్ గ్యాలరీ
          </p>
        </div>

        {/* Testimonial Showcase Card */}
        <div className="max-w-4xl mx-auto">
          <div className="relative glass-card-gold p-8 sm:p-12 rounded-3xl border border-[#C89B5C]/30 shadow-2xl overflow-hidden">
            <FaQuoteLeft className="absolute top-6 right-8 text-6xl text-[#C89B5C]/10 pointer-events-none" />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeReview.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="relative z-10 flex flex-col justify-between"
              >
                {/* Rating Stars */}
                <div className="flex items-center gap-1.5 mb-6">
                  {[...Array(5)].map((_, idx) => (
                    <FaStar
                      key={idx}
                      className={`text-lg ${
                        idx < activeReview.rating ? 'text-yellow-400' : 'text-gray-600'
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-xs font-btn text-[#C89B5C] font-semibold">
                    {activeReview.rating}.0 / 5.0 Rating
                  </span>
                </div>

                {/* Review Comment */}
                <p className="text-base sm:text-xl font-serif-luxury text-gray-200 leading-relaxed font-light italic mb-8">
                  "{activeReview.comment}"
                </p>

                {/* User Info Bar */}
                <div className="flex items-center justify-between pt-6 border-t border-white/10">
                  <div className="flex items-center gap-4">
                    {/* Avatar Initial */}
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#C89B5C] to-[#8B5E3C] text-[#0B0B0B] font-serif-luxury font-bold text-xl flex items-center justify-center shadow-lg">
                      {activeReview.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-base font-serif-luxury font-bold text-white flex items-center gap-2">
                        {activeReview.name}
                        {activeReview.verified && (
                          <FaCheckCircle className="text-[#C89B5C] text-xs" title="Verified Customer" />
                        )}
                      </h4>
                      <p className="text-xs font-btn text-gray-400">
                        {activeReview.role} • <span className="text-[#C89B5C]">{activeReview.location}</span>
                      </p>
                    </div>
                  </div>

                  {/* Navigation controls */}
                  <div className="flex items-center gap-3">
                    <button
                      onClick={prevReview}
                      aria-label="Previous Review"
                      className="w-10 h-10 rounded-full border border-white/20 hover:border-[#C89B5C] text-white hover:text-[#C89B5C] flex items-center justify-center transition-colors"
                    >
                      <FaChevronLeft className="text-sm" />
                    </button>
                    <span className="text-xs font-btn text-gray-400">
                      {currentIndex + 1} / {REVIEWS.length}
                    </span>
                    <button
                      onClick={nextReview}
                      aria-label="Next Review"
                      className="w-10 h-10 rounded-full border border-white/20 hover:border-[#C89B5C] text-white hover:text-[#C89B5C] flex items-center justify-center transition-colors"
                    >
                      <FaChevronRight className="text-sm" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

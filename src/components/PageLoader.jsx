import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PageLoader({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsComplete(true);
            if (onFinish) onFinish();
          }, 400);
          return 100;
        }
        const diff = Math.floor(Math.random() * 15) + 5;
        return Math.min(prev + diff, 100);
      });
    }, 120);

    return () => clearInterval(timer);
  }, [onFinish]);

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          key="loader"
          exit={{ opacity: 0, transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[10000] bg-[#0B0B0B] flex flex-col items-center justify-between p-8 md:p-16 select-none overflow-hidden"
        >
          {/* Background Ambient Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#C89B5C]/10 rounded-full blur-[140px] pointer-events-none" />

          {/* Top Branding Header */}
          <div className="w-full flex justify-between items-center text-xs tracking-widest text-[#A1A1A1] uppercase font-btn z-10">
            <span>HYDERABAD • KOMPALLY</span>
            <span className="text-[#C89B5C]">వి ఇంటీరియర్ గ్యాలరీ</span>
            <span>EST. 2014</span>
          </div>

          {/* Main Logo Reveal */}
          <div className="flex flex-col items-center justify-center text-center z-10 my-auto">
            {/* Crest Emblem */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="w-16 h-16 md:w-20 md:h-20 mb-6 rounded-full border border-[#C89B5C]/40 flex items-center justify-center relative glass-card-gold shadow-[0_0_30px_rgba(200,155,92,0.2)]"
            >
              <span className="font-serif-luxury text-2xl md:text-3xl font-bold text-[#C89B5C]">V</span>
              <motion.div
                className="absolute inset-0 rounded-full border-t-2 border-[#C89B5C]"
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              />
            </motion.div>

            {/* Brand Title */}
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-3xl md:text-5xl lg:text-6xl font-serif-luxury tracking-wider text-white font-medium mb-2"
            >
              V INTERIOR <span className="text-gold-gradient font-semibold">GALLERY</span>
            </motion.h1>

            {/* Telugu Brand Name */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-lg md:text-xl text-[#C89B5C] tracking-wide font-serif-luxury mb-4"
            >
              వి ఇంటీరియర్ గ్యాలరీ
            </motion.div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-xs md:text-sm text-[#A1A1A1] uppercase tracking-[0.25em] font-btn max-w-md"
            >
              Luxury Furniture & Bespoke Interiors
            </motion.p>
          </div>

          {/* Bottom Progress Counter */}
          <div className="w-full max-w-md z-10">
            <div className="flex justify-between items-center text-xs font-btn text-[#A1A1A1] mb-2">
              <span>CRAFTING ELEGANCE</span>
              <span className="font-semibold text-[#C89B5C]">{progress}%</span>
            </div>
            {/* Progress Bar Track */}
            <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden relative">
              <motion.div
                className="h-full bg-gradient-to-r from-[#8B5E3C] via-[#C89B5C] to-[#FFF0D4]"
                style={{ width: `${progress}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

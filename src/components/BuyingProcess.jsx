import React from 'react';
import { motion } from 'framer-motion';
import { DESIGN_PROCESS } from '../data/furnitureData';
import { FaCogs } from 'react-icons/fa';

export default function BuyingProcess() {
  return (
    <section className="py-20 bg-[#0B0B0B] relative overflow-hidden border-t border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181818] border border-[#C89B5C]/30 text-xs font-btn tracking-widest text-[#C89B5C] uppercase mb-3">
            <FaCogs />
            <span>HOW WE WORK</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif-luxury font-medium text-white">
            Our Bespoke <span className="italic text-gold-gradient font-light">Interior Process</span>
          </h2>
          <p className="text-xs font-serif-luxury text-[#C89B5C] mt-1">
            4 సులభమైన దశలలో ఫర్నిచర్ విధానం
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {DESIGN_PROCESS.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-6 rounded-2xl border border-white/10 hover:border-[#C89B5C]/50 transition-all duration-300 relative group flex flex-col justify-between"
            >
              <div>
                <span className="text-4xl font-serif-luxury font-bold text-gold-gradient block mb-4">
                  {item.step}
                </span>
                <h3 className="text-lg font-serif-luxury font-bold text-white mb-2 group-hover:text-[#C89B5C] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-400 font-sans-body font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>
              <div className="mt-6 w-full h-[2px] bg-gradient-to-r from-[#C89B5C] to-transparent" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

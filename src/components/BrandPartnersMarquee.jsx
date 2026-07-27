import React from 'react';
import { BRAND_PARTNERS } from '../data/furnitureData';

export default function BrandPartnersMarquee() {
  return (
    <section className="py-8 bg-[#070707] border-y border-white/5 overflow-hidden">
      <div className="flex items-center gap-2 px-8 mb-4 text-[11px] font-btn tracking-[0.25em] text-[#C89B5C] uppercase justify-center">
        <span>PREMIUM MATERIAL & HARDWARE PARTNERS</span>
      </div>

      <div className="relative overflow-hidden w-full">
        <div className="animate-marquee flex items-center gap-12 whitespace-nowrap">
          {[...BRAND_PARTNERS, ...BRAND_PARTNERS, ...BRAND_PARTNERS].map((partner, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 px-6 py-2.5 rounded-full bg-[#141414] border border-white/10 text-xs font-btn text-gray-300 hover:border-[#C89B5C] hover:text-white transition-colors"
            >
              <span className="text-base">{partner.icon}</span>
              <span className="font-medium tracking-wide">{partner.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

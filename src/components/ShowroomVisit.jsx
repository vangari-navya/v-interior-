import React from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaClock, FaPhoneAlt, FaWhatsapp, FaDirections, FaBuilding } from 'react-icons/fa';
import { COMPANY_INFO } from '../data/furnitureData';

export default function ShowroomVisit() {
  return (
    <section id="showroom" className="py-24 bg-[#0B0B0B] relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#C89B5C]/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#181818] border border-[#C89B5C]/30 text-xs font-btn tracking-widest text-[#C89B5C] uppercase mb-3">
            <FaBuilding />
            <span>KOMPALLY HYDERABAD FLAGSHIP</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif-luxury font-medium text-white">
            Visit Our <span className="italic text-gold-gradient font-light">Showroom</span>
          </h2>
          <p className="text-sm font-serif-luxury text-[#C89B5C] mt-2">
            మా షోరూమ్‌ని సందర్శించండి - కొంపల్లి, హైదరాబాద్
          </p>
          <p className="mt-4 text-sm text-[#A1A1A1] font-sans-body font-light">
            Step inside Hyderabad’s luxury furniture gallery opposite Shree Convention in Kompally. Touch, test cushions, and consult with our interior architects.
          </p>
        </div>

        {/* Content Split: Details Left, Google Map Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Address, Timing & Action Cards (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 glass-card-gold p-8 rounded-3xl border border-[#C89B5C]/30 flex flex-col justify-between shadow-2xl"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-[#C89B5C] text-[#0B0B0B] font-bold text-xl flex items-center justify-center font-serif-luxury shadow-lg">
                  V
                </div>
                <div>
                  <h3 className="text-2xl font-serif-luxury font-bold text-white">
                    {COMPANY_INFO.name}
                  </h3>
                  <p className="text-xs text-[#C89B5C] font-serif-luxury font-semibold">
                    {COMPANY_INFO.teluguName}
                  </p>
                </div>
              </div>

              {/* Address Box */}
              <div className="p-4 rounded-2xl bg-[#0B0B0B]/80 border border-white/10 mb-6">
                <div className="flex items-start gap-3">
                  <FaMapMarkerAlt className="text-xl text-[#C89B5C] mt-1 flex-shrink-0" />
                  <div className="text-xs sm:text-sm text-gray-200 font-sans-body leading-relaxed">
                    <p className="font-semibold text-white">{COMPANY_INFO.address.line1}</p>
                    <p>{COMPANY_INFO.address.line2}</p>
                    <p className="text-[#C89B5C] font-medium">{COMPANY_INFO.address.area}</p>
                    <p>{COMPANY_INFO.address.city} - {COMPANY_INFO.address.pincode}</p>
                  </div>
                </div>
              </div>

              {/* Timings & Phone */}
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3 text-xs sm:text-sm text-gray-300">
                  <FaClock className="text-[#C89B5C] text-base" />
                  <div>
                    <span className="text-gray-400 block font-btn text-[10px] uppercase">Working Hours</span>
                    <span className="text-white font-medium">{COMPANY_INFO.workingHours}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs sm:text-sm text-gray-300">
                  <FaPhoneAlt className="text-[#C89B5C] text-base" />
                  <div>
                    <span className="text-gray-400 block font-btn text-[10px] uppercase">Showroom Contact</span>
                    <a href={`tel:${COMPANY_INFO.phone}`} className="text-[#C89B5C] font-bold hover:underline text-base">
                      {COMPANY_INFO.phone}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-white/10">
              <a
                href={COMPANY_INFO.googleMapsDirections}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3.5 px-4 rounded-full bg-gradient-to-r from-[#C89B5C] to-[#E2C498] text-[#0B0B0B] font-btn font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg hover:shadow-[0_0_25px_rgba(200,155,92,0.5)] transition-all"
              >
                <FaDirections className="text-sm" />
                <span>Get Directions</span>
              </a>

              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="py-3.5 px-5 rounded-full border border-[#C89B5C]/40 text-[#C89B5C] hover:bg-[#C89B5C]/10 font-btn font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
              >
                <FaPhoneAlt />
                <span>Call Now</span>
              </a>

              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappPhone}?text=${encodeURIComponent('Hello V Interior Gallery, I am coming to visit your Kompally showroom.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 px-4 rounded-full bg-[#25D366]/20 border border-[#25D366]/40 text-[#25D366] hover:bg-[#25D366] hover:text-white font-btn font-semibold text-xs flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <FaWhatsapp className="text-base" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Google Map Embed (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative min-h-[400px]"
          >
            <iframe
              title="V Interior Gallery Kompally Map Location"
              src="https://maps.google.com/maps?q=Kompally+Hyderabad+Shree+Convention&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full min-h-[450px] border-0 filter grayscale contrast-125 brightness-90 hover:filter-none transition-all duration-700"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            {/* Map Overlay Badge */}
            <div className="absolute top-4 left-4 glass-card p-3 rounded-xl border border-white/10 text-xs font-btn text-white pointer-events-none">
              <span className="text-[#C89B5C] font-semibold">📍 Kompally Landmark:</span> Opposite Shree Convention
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

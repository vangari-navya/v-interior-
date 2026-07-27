import React from 'react';
import { FaPhoneAlt, FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaChevronUp, FaInstagram, FaFacebookF, FaYoutube } from 'react-icons/fa';
import { COMPANY_INFO, CATEGORIES } from '../data/furnitureData';

export default function Footer({ onNavigate }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050505] text-gray-400 pt-20 pb-12 border-t border-[#C89B5C]/20 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-[#C89B5C]/5 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Footer 4 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16 border-b border-white/10">
          
          {/* Col 1 & 2: Brand Identity & Telugu Ethos (2 cols) */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-full border border-[#C89B5C] bg-[#161616] flex items-center justify-center font-serif-luxury font-bold text-xl text-[#C89B5C]">
                V
              </div>
              <div>
                <span className="font-serif-luxury text-xl font-bold text-white block">
                  V INTERIOR <span className="text-[#C89B5C]">GALLERY</span>
                </span>
                <span className="text-xs font-serif-luxury text-[#C89B5C]">
                  వి ఇంటీరియర్ గ్యాలరీ
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-gray-400 font-sans-body font-light leading-relaxed mb-6 max-w-sm">
              Hyderabad’s premier furniture and interior showroom offering luxury sofas, royal beds, onyx dining suites, modular wardrobes, and end-to-end bespoke interior turn-key solutions.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#141414] border border-white/10 text-gray-300 hover:text-[#C89B5C] hover:border-[#C89B5C] flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <FaInstagram className="text-sm" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#141414] border border-white/10 text-gray-300 hover:text-[#C89B5C] hover:border-[#C89B5C] flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <FaFacebookF className="text-sm" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#141414] border border-white/10 text-gray-300 hover:text-[#C89B5C] hover:border-[#C89B5C] flex items-center justify-center transition-colors"
                aria-label="YouTube"
              >
                <FaYoutube className="text-sm" />
              </a>
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappPhone}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#25D366]/20 border border-[#25D366]/40 text-[#25D366] hover:bg-[#25D366] hover:text-white flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <FaWhatsapp className="text-sm" />
              </a>
            </div>
          </div>

          {/* Col 3: Categories */}
          <div>
            <h4 className="text-xs font-btn text-white uppercase tracking-widest font-semibold mb-4 border-b border-white/10 pb-2">
              Categories
            </h4>
            <ul className="space-y-2.5 text-xs font-sans-body">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => onNavigate('categories')}
                    className="hover:text-[#C89B5C] transition-colors"
                  >
                    {cat.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Quick Links */}
          <div>
            <h4 className="text-xs font-btn text-white uppercase tracking-widest font-semibold mb-4 border-b border-white/10 pb-2">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs font-sans-body">
              <li><button onClick={() => onNavigate('hero')} className="hover:text-[#C89B5C] transition-colors">Home</button></li>
              <li><button onClick={() => onNavigate('showcase')} className="hover:text-[#C89B5C] transition-colors">Furniture Showcase</button></li>
              <li><button onClick={() => onNavigate('gallery')} className="hover:text-[#C89B5C] transition-colors">Interior Gallery</button></li>
              <li><button onClick={() => onNavigate('why-us')} className="hover:text-[#C89B5C] transition-colors">Why Choose Us</button></li>
              <li><button onClick={() => onNavigate('about')} className="hover:text-[#C89B5C] transition-colors">About Showroom</button></li>
              <li><button onClick={() => onNavigate('reviews')} className="hover:text-[#C89B5C] transition-colors">Customer Reviews</button></li>
              <li><button onClick={() => onNavigate('contact')} className="hover:text-[#C89B5C] transition-colors">Contact Us</button></li>
            </ul>
          </div>

          {/* Col 5: Showroom Address & Call */}
          <div>
            <h4 className="text-xs font-btn text-white uppercase tracking-widest font-semibold mb-4 border-b border-white/10 pb-2">
              Kompally Flagship
            </h4>
            <div className="space-y-3 text-xs font-sans-body">
              <div className="flex items-start gap-2">
                <FaMapMarkerAlt className="text-[#C89B5C] text-sm mt-0.5 flex-shrink-0" />
                <span>Opposite Shree Convention, Ruby Block, Kompally, Hyderabad 500100</span>
              </div>
              <div className="flex items-center gap-2">
                <FaPhoneAlt className="text-[#C89B5C] text-xs flex-shrink-0" />
                <a href={`tel:${COMPANY_INFO.phone}`} className="text-white font-bold hover:text-[#C89B5C]">
                  {COMPANY_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <FaEnvelope className="text-[#C89B5C] text-xs flex-shrink-0" />
                <span>{COMPANY_INFO.email}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-btn">
          <p className="text-gray-500 text-center sm:text-left">
            © {new Date().getFullYear()} V INTERIOR GALLERY (వి ఇంటీరియర్ గ్యాలరీ). All Rights Reserved. Designed for Luxury Living in Hyderabad.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-[#C89B5C] hover:text-white transition-colors uppercase tracking-wider font-semibold"
          >
            <span>Back To Top</span>
            <div className="w-6 h-6 rounded-full border border-[#C89B5C] flex items-center justify-center text-xs">
              <FaChevronUp />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}

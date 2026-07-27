import React from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaDirections, FaClock, FaCompass } from 'react-icons/fa';
import { COMPANY_INFO } from '../data/furnitureData';

export default function ContactSection() {
  const googleMapsDirectionsUrl = "https://www.google.com/maps/dir/?api=1&destination=V+Interior+Gallery+Kompally+Hyderabad";
  const whatsappMsg = "Hello V Interior Gallery! I would like to inquire about your furniture collections in Kompally Hyderabad.";

  const contactCards = [
    {
      id: 'phone',
      icon: <FaPhoneAlt className="text-xl text-[#C89B5C]" />,
      title: 'Call Showroom Desk',
      subTitle: 'తక్షణ ఫోన్ సంప్రదింపు',
      detail: COMPANY_INFO.phone,
      actionText: 'Call 08008886000',
      actionUrl: `tel:${COMPANY_INFO.phone}`,
      isPrimary: false
    },
    {
      id: 'whatsapp',
      icon: <FaWhatsapp className="text-2xl text-[#25D366]" />,
      title: 'WhatsApp Inquiry',
      subTitle: 'వాట్సాప్ ద్వారా మెసేజ్ చేయండి',
      detail: '+91 8008886000',
      actionText: 'Chat on WhatsApp',
      actionUrl: `https://wa.me/${COMPANY_INFO.whatsappPhone}?text=${encodeURIComponent(whatsappMsg)}`,
      isPrimary: true,
      isWhatsapp: true
    },
    {
      id: 'email',
      icon: <FaEnvelope className="text-xl text-[#C89B5C]" />,
      title: 'Email Consultation',
      subTitle: 'ఈమెయిల్ సంప్రదింపు',
      detail: COMPANY_INFO.email,
      actionText: 'Send Email Inquiry',
      actionUrl: `mailto:${COMPANY_INFO.email}`,
      isPrimary: false
    },
    {
      id: 'location',
      icon: <FaMapMarkerAlt className="text-xl text-[#C89B5C]" />,
      title: 'Showroom Location',
      subTitle: 'కొంపల్లి ఫ్లాగ్‌షిప్ షోరూమ్',
      detail: 'Opposite Shree Convention, Ruby Block, Kompally, Hyderabad 500100',
      actionText: 'Get Driving Directions',
      actionUrl: googleMapsDirectionsUrl,
      isPrimary: false,
      isLocation: true
    }
  ];

  return (
    <section id="contact" className="py-24 bg-[#0B0B0B] relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#C89B5C]/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#161616] border border-[#C89B5C]/30 text-xs font-btn tracking-widest text-[#C89B5C] uppercase mb-4 shadow-sm">
            <FaCompass />
            <span>VISIT OUR FLAGSHIP SHOWROOM</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif-luxury font-medium text-white leading-tight">
            Get In <span className="italic text-gold-gradient font-light">Touch</span>
          </h2>
          <p className="text-sm font-serif-luxury text-[#C89B5C] mt-2">
            మమ్మల్ని సంప్రదించండి - వి ఇంటీరియర్ గ్యాలరీ
          </p>
          <p className="mt-4 text-sm text-[#A1A1A1] font-sans-body font-light leading-relaxed max-w-xl mx-auto">
            Experience 15,000+ sq.ft of luxury sofas, dining suites, royal beds, and custom interior turn-key solutions at Kompally, Hyderabad.
          </p>
        </div>

        {/* 4 Centered Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {contactCards.map((card) => (
            <div
              key={card.id}
              className={`p-8 rounded-3xl border transition-all duration-300 flex flex-col justify-between group ${
                card.isWhatsapp
                  ? 'bg-gradient-to-br from-[#121E16] via-[#0B0B0B] to-[#0B0B0B] border-[#25D366]/40 shadow-[0_0_30px_rgba(37,211,102,0.15)] hover:border-[#25D366]'
                  : 'glass-card-gold border-[#C89B5C]/30 hover:border-[#C89B5C] shadow-xl'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${
                    card.isWhatsapp ? 'bg-[#25D366]/10 border-[#25D366]/30' : 'bg-[#141414] border-[#C89B5C]/30'
                  }`}>
                    {card.icon}
                  </div>
                  <span className="text-[10px] font-btn tracking-widest text-[#C89B5C] uppercase px-3 py-1 rounded-full bg-[#181818] border border-white/5">
                    {card.subTitle}
                  </span>
                </div>

                <h3 className="text-xl font-serif-luxury font-bold text-white mb-2 group-hover:text-[#C89B5C] transition-colors">
                  {card.title}
                </h3>
                <p className="text-sm font-sans-body text-gray-300 font-light leading-relaxed mb-8">
                  {card.detail}
                </p>
              </div>

              <a
                href={card.actionUrl}
                target={card.isWhatsapp || card.isLocation ? "_blank" : "_self"}
                rel="noopener noreferrer"
                className={`w-full py-3.5 px-6 rounded-2xl font-btn font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2.5 transition-all shadow-md ${
                  card.isWhatsapp
                    ? 'bg-[#25D366] text-white hover:bg-[#20b859] shadow-[0_0_20px_rgba(37,211,102,0.3)]'
                    : 'bg-gradient-to-r from-[#C89B5C] via-[#D8AD6E] to-[#C89B5C] text-[#0B0B0B] hover:shadow-[0_0_25px_rgba(200,155,92,0.5)]'
                }`}
              >
                {card.isLocation && <FaDirections className="text-sm" />}
                <span>{card.actionText}</span>
              </a>
            </div>
          ))}
        </div>

        {/* Bottom Banner - Showroom Timings & Direct Guarantee */}
        <div className="mt-10 p-6 rounded-3xl glass-card border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#161616] border border-[#C89B5C]/30 flex items-center justify-center text-[#C89B5C] flex-shrink-0">
              <FaClock />
            </div>
            <div>
              <h4 className="text-xs font-btn text-white uppercase tracking-wider font-bold">
                Showroom Visiting Hours
              </h4>
              <p className="text-xs text-gray-400 font-sans-body">
                Open All 7 Days a Week • <span className="text-[#C89B5C] font-semibold">10:00 AM to 10:00 PM</span>
              </p>
            </div>
          </div>

          <div className="px-4 py-2 rounded-full bg-[#181818] border border-[#C89B5C]/30 text-xs font-btn text-[#C89B5C]">
            ⚡ Instant Response Guarantee
          </div>
        </div>

      </div>
    </section>
  );
}

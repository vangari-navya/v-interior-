import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPaperPlane, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaCheckCircle, FaWhatsapp } from 'react-icons/fa';
import confetti from 'canvas-confetti';
import { COMPANY_INFO } from '../data/furnitureData';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    productInterested: 'Living Room Sofas',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const productOptions = [
    'Living Room Sofas',
    'Bedroom Beds',
    'Dining Table Suite',
    'Executive Office Furniture',
    'Modular Wardrobes',
    'Orthopedic Mattresses',
    'Home Décor Accents',
    'Full Home Interior Turnkey'
  ];

  const validate = () => {
    let errs = {};
    if (!formData.name.trim()) errs.name = 'Full Name is required';
    if (!formData.phone.trim()) {
      errs.phone = 'Phone Number is required';
    } else if (!/^[0-9+\s-]{8,15}$/.test(formData.phone)) {
      errs.phone = 'Valid phone number required';
    }
    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = 'Invalid email address';
    }
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);

    if (Object.keys(errs).length === 0) {
      setIsSubmitting(true);

      setTimeout(() => {
        setIsSubmitting(false);
        setSubmittedSuccess(true);

        // Confetti explosion
        confetti({
          particleCount: 120,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#C89B5C', '#8B5E3C', '#FFFFFF', '#E2C498']
        });
      }, 1000);
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#0B0B0B] relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#C89B5C]/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#181818] border border-[#C89B5C]/30 text-xs font-btn tracking-widest text-[#C89B5C] uppercase mb-3">
            <FaPaperPlane />
            <span>START YOUR LUXURY SPACE TRANSFORMATION</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif-luxury font-medium text-white">
            Get In <span className="italic text-gold-gradient font-light">Touch</span>
          </h2>
          <p className="text-sm font-serif-luxury text-[#C89B5C] mt-2">
            మమ్మల్ని సంప్రదించండి - వి ఇంటీరియర్ గ్యాలరీ
          </p>
          <p className="mt-4 text-sm text-[#A1A1A1] font-sans-body font-light">
            Fill out the form for personalized catalogue brochures, 3D design quotes, or showroom appointment bookings.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Contact Info Card Left (5 cols) */}
          <div className="lg:col-span-5 glass-card-gold p-8 rounded-3xl border border-[#C89B5C]/30 flex flex-col justify-between shadow-2xl">
            <div>
              <h3 className="text-2xl font-serif-luxury font-bold text-white mb-2">
                Showroom Desk
              </h3>
              <p className="text-xs text-[#C89B5C] font-serif-luxury mb-6">
                వి ఇంటీరియర్ గ్యాలరీ - కొంపల్లి, హైదరాబాద్
              </p>

              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#0B0B0B] border border-[#C89B5C]/30 flex items-center justify-center text-[#C89B5C] flex-shrink-0">
                    <FaPhoneAlt />
                  </div>
                  <div>
                    <h4 className="text-xs font-btn text-gray-400 uppercase">Call Showroom</h4>
                    <a href={`tel:${COMPANY_INFO.phone}`} className="text-base font-bold text-white hover:text-[#C89B5C]">
                      {COMPANY_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#0B0B0B] border border-[#25D366]/30 flex items-center justify-center text-[#25D366] flex-shrink-0">
                    <FaWhatsapp className="text-lg" />
                  </div>
                  <div>
                    <h4 className="text-xs font-btn text-gray-400 uppercase">WhatsApp Inquiry</h4>
                    <a
                      href={`https://wa.me/${COMPANY_INFO.whatsappPhone}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-bold text-[#25D366] hover:underline"
                    >
                      +91 8008886000
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#0B0B0B] border border-[#C89B5C]/30 flex items-center justify-center text-[#C89B5C] flex-shrink-0">
                    <FaEnvelope />
                  </div>
                  <div>
                    <h4 className="text-xs font-btn text-gray-400 uppercase">Email</h4>
                    <a href={`mailto:${COMPANY_INFO.email}`} className="text-sm font-semibold text-white hover:text-[#C89B5C]">
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#0B0B0B] border border-[#C89B5C]/30 flex items-center justify-center text-[#C89B5C] flex-shrink-0">
                    <FaMapMarkerAlt />
                  </div>
                  <div>
                    <h4 className="text-xs font-btn text-gray-400 uppercase">Location</h4>
                    <p className="text-xs text-gray-300 font-sans-body leading-relaxed">
                      Opposite Shree Convention, Ruby Block, Kompally, Hyderabad, Telangana 500100
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#0B0B0B]/80 border border-white/10 text-xs text-gray-300">
              <span className="text-[#C89B5C] font-semibold">⚡ Instant Response:</span> Submissions sent here trigger immediate callback from our Kompally senior design consultant.
            </div>
          </div>

          {/* Form Card Right (7 cols) */}
          <div className="lg:col-span-7 glass-card p-8 sm:p-10 rounded-3xl border border-white/10 shadow-2xl relative">
            
            {submittedSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center flex flex-col items-center justify-center"
              >
                <div className="w-20 h-20 rounded-full bg-[#C89B5C]/20 border border-[#C89B5C] text-[#C89B5C] flex items-center justify-center text-4xl mb-6 shadow-[0_0_30px_rgba(200,155,92,0.4)]">
                  <FaCheckCircle />
                </div>
                <h3 className="text-2xl font-serif-luxury font-bold text-white mb-2">
                  Enquiry Received Successfully!
                </h3>
                <p className="text-sm text-gray-300 font-sans-body max-w-md mb-6">
                  Thank you, <span className="text-[#C89B5C] font-semibold">{formData.name}</span>. Our senior interior manager will call you at <span className="text-white font-semibold">{formData.phone}</span> shortly.
                </p>

                <div className="flex gap-4">
                  <button
                    onClick={() => {
                      setSubmittedSuccess(false);
                      setFormData({
                        name: '',
                        phone: '',
                        email: '',
                        productInterested: 'Living Room Sofas',
                        message: ''
                      });
                    }}
                    className="px-6 py-2.5 rounded-full border border-white/20 text-xs font-btn text-white hover:border-[#C89B5C]"
                  >
                    Send Another Inquiry
                  </button>

                  <a
                    href={`https://wa.me/${COMPANY_INFO.whatsappPhone}?text=${encodeURIComponent(`Hi V Interior Gallery, I just submitted an inquiry for ${formData.productInterested}.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2.5 rounded-full bg-[#25D366] text-white text-xs font-btn font-bold flex items-center gap-2"
                  >
                    <FaWhatsapp /> WhatsApp Now
                  </a>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <div>
                    <label className="block text-xs font-btn text-gray-300 uppercase tracking-wider mb-2">
                      Your Full Name <span className="text-[#C89B5C]">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Rajesh Reddy"
                      className={`w-full px-4 py-3.5 rounded-xl bg-[#0B0B0B] border text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C89B5C] transition-colors ${
                        errors.name ? 'border-red-500' : 'border-white/10'
                      }`}
                    />
                    {errors.name && <p className="text-[11px] text-red-400 mt-1">{errors.name}</p>}
                  </div>

                  {/* Phone Input */}
                  <div>
                    <label className="block text-xs font-btn text-gray-300 uppercase tracking-wider mb-2">
                      Phone Number <span className="text-[#C89B5C]">*</span>
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. 09876543210"
                      className={`w-full px-4 py-3.5 rounded-xl bg-[#0B0B0B] border text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C89B5C] transition-colors ${
                        errors.phone ? 'border-red-500' : 'border-white/10'
                      }`}
                    />
                    {errors.phone && <p className="text-[11px] text-red-400 mt-1">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Email Input */}
                  <div>
                    <label className="block text-xs font-btn text-gray-300 uppercase tracking-wider mb-2">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@domain.com"
                      className="w-full px-4 py-3.5 rounded-xl bg-[#0B0B0B] border border-white/10 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C89B5C] transition-colors"
                    />
                    {errors.email && <p className="text-[11px] text-red-400 mt-1">{errors.email}</p>}
                  </div>

                  {/* Product Interest Select */}
                  <div>
                    <label className="block text-xs font-btn text-gray-300 uppercase tracking-wider mb-2">
                      Product / Service Interested
                    </label>
                    <select
                      value={formData.productInterested}
                      onChange={(e) => setFormData({ ...formData, productInterested: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#0B0B0B] border border-white/10 text-sm text-white focus:outline-none focus:border-[#C89B5C] transition-colors"
                    >
                      {productOptions.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#141414] text-white">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message Input */}
                <div>
                  <label className="block text-xs font-btn text-gray-300 uppercase tracking-wider mb-2">
                    Message / Customization Details
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your home dimensions, floor plan, preferred materials, or timeline..."
                    className="w-full px-4 py-3.5 rounded-xl bg-[#0B0B0B] border border-white/10 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#C89B5C] transition-colors resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-[#C89B5C] via-[#D8AD6E] to-[#C89B5C] text-[#0B0B0B] font-btn font-bold text-xs uppercase tracking-widest hover:shadow-[0_0_30px_rgba(200,155,92,0.6)] transition-all flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <FaPaperPlane />
                      <span>SEND ENQUIRY NOW</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

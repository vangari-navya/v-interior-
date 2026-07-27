import React from 'react';
import { FaInstagram, FaHeart } from 'react-icons/fa';

export default function InstagramGrid() {
  const instaPosts = [
    { id: 1, image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=600&auto=format&fit=crop", likes: "1.4k" },
    { id: 2, image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=600&auto=format&fit=crop", likes: "2.1k" },
    { id: 3, image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?q=80&w=600&auto=format&fit=crop", likes: "980" },
    { id: 4, image: "https://images.unsplash.com/photo-1558882224-dda166733046?q=80&w=600&auto=format&fit=crop", likes: "3.2k" },
    { id: 5, image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=600&auto=format&fit=crop", likes: "1.8k" },
    { id: 6, image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=600&auto=format&fit=crop", likes: "2.5k" }
  ];

  return (
    <section className="py-20 bg-[#070707] border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181818] border border-[#C89B5C]/30 text-xs font-btn text-[#C89B5C] uppercase mb-2">
          <FaInstagram />
          <span>FOLLOW @VINTERIORGALLERY</span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-serif-luxury text-white">
          Showroom Transformations on Instagram
        </h3>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 max-w-7xl mx-auto px-4">
        {instaPosts.map((post) => (
          <div key={post.id} className="group relative aspect-square rounded-2xl overflow-hidden border border-white/10 cursor-pointer">
            <img src={post.image} alt="Insta interior" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 text-white font-btn text-xs font-bold">
              <FaHeart className="text-red-500" />
              <span>{post.likes}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Star, Plus, Check, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ease = [0.22, 1, 0.36, 1];

// ⚠️ ضيفي id لكل منتج عشان يودّي لصفحة المنتج
export const bestSellers = [
  { id: 'fur',   name: 'كولونات فيونكة فوطة', tag: 'الأكثر مبيعاً', price: '160', oldPrice: '٢٤٠', img: 'https://images.baby-style-store.com/%D9%85%D8%A8%D8%B7%D9%86%20%D9%81%D8%B1%D9%88/WhatsApp%20Image%202026-10-21%20at%204.15.36%20PM.jpeg', rating: '٤.٩', reviews: '٢٤٠' },
  { id: 'fur',   name: 'كولونات مبطنة فرو',   tag: 'جديد',         price: '155', oldPrice: '١٨٠', img: 'https://images.baby-style-store.com/%D9%85%D8%A8%D8%B7%D9%86%20%D9%81%D8%B1%D9%88/WhatsApp%20Image%202026-10-21%20at%203.34.19%20PM.jpeg', rating: '٤.٨', reviews: '١٨٧' },
  { id: 'magical',       name: 'كولون سحري',          tag: 'مميز',         price: '150', oldPrice: '280',  img: 'https://images.baby-style-store.com/%D9%83%D9%88%D9%84%D9%88%D9%86%20%D8%B3%D8%AD%D8%B1%D9%8A/%D8%B3%D8%AD%D8%B1%D9%8A3.webp', rating: '٥.٠', reviews: '٣١٢' },
  { id: 'lined', name: 'كولونات مبطبة فوطة',  tag: 'الأكثر مبيعاً', price: '165', oldPrice: '٢٤٠', img: 'https://images.baby-style-store.com/%D9%83%D9%88%D9%84%D9%88%D9%86%D8%A7%D8%AA%20%D8%B3%D8%A7%D8%AF%D9%87%20%D9%85%D8%A8%D8%B7%D9%86%D9%87/WhatsApp%20Image%202026-10-02%20at%209.59.21%20AM.jpeg', rating: '٤.٧', reviews: '١٥٦' },
];

function BestSellerCard({ item, index }) {

  const navigate = useNavigate();

  

  const productPath = `/winter/${item.id}`;

  const handleCardClick = (e) => {
    // لو الضغط على زرار السلة متعملش تنقل
    if (e.target.closest('button')) return;
    navigate(productPath);
  };

  return (
    <motion.a
       href={productPath}  
      onClick={(e) => { e.preventDefault(); handleCardClick(e); }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease }}
      className="group block cursor-pointer"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#EBE8E3]">
        <img
          src={item.img}
          alt={item.name}
          className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
        <span
          className={`absolute top-3 right-3 rounded-full px-2.5 py-1 text-[10px] font-bold backdrop-blur ${
            item.tag === 'الأكثر مبيعاً' ? 'bg-[#A53656] text-white'
            : item.tag === 'جديد' ? 'bg-[#D7ED7C] text-[#3F4C00]'
            : 'bg-white/95 text-[#1C1C19]'
          }`}
        >
          {item.tag}
        </span>
      
      </div>
      <div className="pt-3 px-0.5">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="text-[14px] font-medium leading-tight text-[#1C1C19]">{item.name}</h3>
          <div className="flex items-center gap-1 shrink-0">
            <Star size={11} fill="#1C1C19" className="text-[#1C1C19]" />
            <span className="text-[11px] font-semibold">{item.rating}</span>
          </div>
        </div>
        <div className="flex items-center gap-2 text-[12px]">
          <span className="font-bold text-[#1C1C19]">{item.price} ج.م</span>
          <span className="text-[#5A5C5C]/60 line-through">{item.oldPrice}</span>
          <span className="text-[10px] text-[#5A5C5C]">({item.reviews})</span>
        </div>
      </div>
    </motion.a>
  );
}

export default function BestSellers() {
  return (
    <section id="best" className="mx-auto max-w-[1280px] px-6 py-16 md:py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#F6E4E4]/30 to-transparent pointer-events-none" />
      <div className="relative">
        <div className="flex items-end justify-between gap-4 mb-10 flex-wrap">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease }}
              className="inline-flex items-center gap-2 mb-3 text-[11px] uppercase tracking-[0.15em] font-medium text-[#A53656]"
            >
              <Sparkles size={13} />
              Best Sellers
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1, ease }}
              className="text-[clamp(1.7rem,3.5vw,2.6rem)] font-medium tracking-tight leading-tight"
            >
              الأكثر مبيعاً هذا الشتاء
            </motion.h2>
          </div>
          <motion.a
            href="/"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-[#1C1C19] hover:text-[#A53656] transition-colors pb-1 border-b border-transparent hover:border-[#A53656]"
          >
            شوفي كل المنتجات
            <ArrowLeft size={13} strokeWidth={2.4} className="transition-transform group-hover:-translate-x-0.5" />
          </motion.a>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {bestSellers.map((item, i) => (
            <BestSellerCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
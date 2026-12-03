// src/features/legginsLinedGirls/LegginsGirlsFur.jsx
import { useParams } from 'react-router-dom';
import { getCategoryData } from '../features/legginsLinedGirls/categoryData';
import OffersSection from '../features/legginsLinedGirls/OffersSection';
import HeroSec from '../features/legginsLinedGirls/HeroSec';
import { heroByCategory } from '../features/legginsLinedGirls/heroData';
import ProductList from '../features/legginsLinedGirls/ProductList';


const FONT_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&family=Tajawal:wght@400;500;700&display=swap');
.ll-display { font-family: 'Cairo', 'Tajawal', system-ui, sans-serif; }
.ll-body    { font-family: 'Tajawal', 'Cairo', system-ui, sans-serif; }
`;

/* ================= BENEFITS ================= */
function BenefitsBar({ benefits }) {
  return (
    <section className="ll-body bg-[#2B1A3F] text-white">
      <ul className="mx-auto grid max-w-[1280px] gap-px bg-white/10 grid-cols-2 lg:grid-cols-4">
        {benefits.map((item) => (
          <li key={item.title} className="bg-[#2B1A3F] px-6 py-8 lg:px-8">
            <h3 className="ll-display text-lg font-bold text-[#FBD68B]">{item.title}</h3>
            <p className="mt-2 max-w-[32ch] text-sm leading-relaxed text-white/75">{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ================= SIZE GUIDE ================= */
function SizeGuide({ sizes }) {
  return (
    <section className="ll-body mx-auto max-w-[900px] px-6 py-16 md:py-20">
      <h2 className="ll-display text-3xl font-black text-[#2B1A3F] md:text-4xl">دليل المقاسات</h2>
      <p className="mt-2 text-[#2B1A3F]/70">لو بين مقاسين، اختاري الأكبر.</p>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {sizes.map((s) => (
          <div key={s.size} className="rounded-2xl border border-[#2B1A3F]/10 bg-white p-4 text-[#2B1A3F] transition-all hover:border-[#FBD68B] hover:shadow-[0_10px_25px_-15px_rgba(43,26,63,0.3)]">
            <p className="ll-display text-lg font-extrabold">{s.size}</p>
            <p className="text-sm text-[#2B1A3F]/70">{s.age}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ================= FINAL CTA ================= */
function FinalCta({ cta }) {
  return (
    <section className="ll-body px-6 pb-20">
      <div className="mx-auto max-w-[1280px] rounded-[32px] bg-[#FBD68B] px-8 py-14 text-center md:py-20">
        <h2 className="ll-display mx-auto max-w-3xl text-4xl font-black text-[#2B1A3F] md:text-5xl">{cta.title}</h2>
        <p className="mx-auto mt-4 max-w-md text-lg text-[#2B1A3F]/80">{cta.desc}</p>
        <a href="#shop" className="mt-8 inline-block rounded-full bg-[#2B1A3F] px-8 py-4 font-bold text-white hover:bg-[#44285F]">
          {cta.button}
        </a>
      </div>
    </section>
  );
}

/* ================= PAGE ================= */
export default function LegginsGirlsFur() {
  const { category } = useParams();
  const data = getCategoryData(category);

  // ✅ اختاري الـ hero حسب الكاتيجوري
  const heroKey = category === 'leggins-girls-fur' ? 'girls' : 'women';
  const hero = heroByCategory[heroKey] || heroByCategory.women;

  return (
    <div dir="rtl" lang="ar" className="ll-body bg-white">
      <style>{FONT_CSS}</style>

      <HeroSec hero={hero} />
      <BenefitsBar benefits={data.benefits} />
       <ProductList category={category} />
      <OffersSection sectionKey={data.key} />
      <SizeGuide sizes={data.sizes} />
      <FinalCta cta={data.finalCta} />
    </div>
  );
}
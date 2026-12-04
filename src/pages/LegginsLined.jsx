// src/pages/LegginsGirlsFur.jsx
import { useState, useRef } from "react";
import { useParams } from "react-router-dom";

import { getCategoryData } from "../features/legginsLinedGirls/categoryData";
import OffersSection from "../features/legginsLinedGirls/OffersSection";
import HeroSec from "../features/legginsLinedGirls/HeroSec";
import { heroByCategory } from "../features/legginsLinedGirls/heroData";
import ProductList from "../features/legginsLinedGirls/ProductList";
import SizeTableLL from "../features/legginsLinedGirls/SizeTableLL";
import OrderCollection from "../features/legginsLinedGirls/OrderCollectionLL";
import RealLifeLL from "../features/legginsLinedGirls/RealLifeLL";
import MaterialSec from "../features/legginsLinedGirls/MaterialSec";
import FAQ from "../features/BackToSchool/FAQ";

const FONT_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&family=Tajawal:wght@400;500;700&display=swap');
.ll-display { font-family: 'Cairo', 'Tajawal', system-ui, sans-serif; }
.ll-body    { font-family: 'Tajawal', 'Cairo', system-ui, sans-serif; }
html { scroll-behavior: smooth; }
@keyframes ll-twinkle { 0%,100% { opacity:.9; transform: scale(1) rotate(0deg); } 50% { opacity:.45; transform: scale(.85) rotate(12deg); } }
.ll-twinkle { animation: ll-twinkle 4.5s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .ll-twinkle { animation: none; }
}
`;

/* لو عايزة كل سكشن يحتفظ بخلفيته الأصلية خليها false */
const UNIFY_BACKGROUNDS = true;

/* ================= أشكال زخرفية ================= */
const Sparkle = ({ className = "", color = "#E8B85C" }) => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden
    className={`ll-twinkle pointer-events-none absolute ${className}`}
    fill={color}
  >
    <path d="M12 0c.6 5.6 2.4 8.2 5 9.6 2 1.1 4.2 1.6 7 2.4-2.8.8-5 1.3-7 2.4-2.6 1.4-4.4 4-5 9.6-.6-5.6-2.4-8.2-5-9.6C5.9 13.3 3.8 12.8 1 12c2.8-.8 4.9-1.3 6.9-2.4C10.5 8.2 11.4 5.6 12 0z" />
  </svg>
);

const Heart = ({ className = "", color = "#F4A6C0" }) => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden
    className={`pointer-events-none absolute ${className}`}
    fill={color}
  >
    <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 2.9 4.5 6.6 4.5c2 0 3.7 1 5.4 3 1.7-2 3.4-3 5.4-3 3.7 0 5.7 3.9 4.2 7.3C19.5 16.4 12 21 12 21z" />
  </svg>
);

/* ================= BAND =================
   كل سكشن بخلفية باستيل ناعمة + حافة مموّجة + لمسات زخرفية خفيفة */
const TONES = {
  blush: {
    bg: "bg-[#FFF1F5]",
    wave: "text-[#FFF1F5]",
    blobA: "bg-[#F9C6D8]/60",
    blobB: "bg-[#FBD68B]/40",
  },
  lavender: {
    bg: "bg-[#F5EFFC]",
    wave: "text-[#F5EFFC]",
    blobA: "bg-[#D9C6F2]/60",
    blobB: "bg-[#F9C6D8]/40",
  },
  cream: {
    bg: "bg-[#FFF8EA]",
    wave: "text-[#FFF8EA]",
    blobA: "bg-[#FBD68B]/45",
    blobB: "bg-[#D9C6F2]/45",
  },
};

function Band({
  tone = "blush",
  id,
  wave = true,
  sparkles = "start",
  children,
}) {
  const t = TONES[tone];
  return (
    <div id={id} className={`relative scroll-mt-4 ${t.bg}`}>
      {/* حافة مموّجة بتنزل فوق السكشن اللي قبلها */}
      {wave && (
        <svg
          aria-hidden
          viewBox="0 0 1440 48"
          preserveAspectRatio="none"
          className={`pointer-events-none absolute inset-x-0 top-0 z-[2] h-6 w-full -translate-y-[calc(100%-1px)] md:h-10 ${t.wave}`}
          fill="currentColor"
        >
          <path d="M0 48V22C120 4 240 4 360 20s240 26 360 14 240-30 360-26 240 14 360 20v18z" />
        </svg>
      )}

      {/* طبقة الزخرفة */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "radial-gradient(#2B1A3F 1.2px, transparent 1.4px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div
          className={`absolute -top-24 -right-20 h-72 w-72 rounded-full blur-3xl ${t.blobA}`}
        />
        <div
          className={`absolute -bottom-24 -left-20 h-72 w-72 rounded-full blur-3xl ${t.blobB}`}
        />
        {sparkles === "start" && (
          <>
            <Sparkle className="top-10 left-[6%] h-5 w-5 md:h-7 md:w-7" />
            <Heart className="top-24 left-[14%] h-3.5 w-3.5 opacity-70 md:h-5 md:w-5" />
            <Sparkle
              className="bottom-12 right-[7%] h-4 w-4 md:h-6 md:w-6"
              color="#C8A5EC"
            />
          </>
        )}
        {sparkles === "end" && (
          <>
            <Sparkle
              className="top-14 right-[8%] h-5 w-5 md:h-7 md:w-7"
              color="#C8A5EC"
            />
            <Heart className="bottom-16 right-[16%] h-3.5 w-3.5 opacity-70 md:h-5 md:w-5" />
            <Sparkle className="bottom-10 left-[6%] h-4 w-4 md:h-6 md:w-6" />
          </>
        )}
      </div>

      <div
        className={`relative z-[1] ${
          UNIFY_BACKGROUNDS ? "[&>section]:!bg-transparent" : ""
        }`}
      >
        {children}
      </div>
    </div>
  );
}

/* ================= BENEFITS ================= */
function BenefitsBar({ benefits }) {
  return (
    <section className="ll-body bg-[#2B1A3F] text-white">
      <ul className="mx-auto grid max-w-[1200px] grid-cols-2 px-5 md:px-8 lg:grid-cols-4">
        {benefits.map((item, i) => (
          <li
            key={item.title}
            className={`border-white/10 px-4 py-8 lg:px-8 lg:py-10
              ${i % 2 === 0 ? "border-l" : ""}
              ${i < 2 ? "border-b lg:border-b-0" : ""}
              ${i > 0 ? "lg:border-l" : ""}
              ${i === 0 ? "lg:border-l" : ""}`}
          >
            <h3 className="ll-display text-base font-extrabold text-[#FBD68B] md:text-lg">
              {item.title}
            </h3>
            <p className="mt-2 max-w-[32ch] text-[13px] leading-7 text-white/70 md:text-sm">
              {item.text}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ================= FINAL CTA ================= */
function FinalCta({ cta, onClick }) {
  return (
    <section className="ll-body px-5 py-16 md:px-8 md:py-24">
      <div className="relative mx-auto max-w-[1200px] overflow-hidden rounded-[28px] bg-[#2B1A3F] px-6 py-14 text-center md:rounded-[36px] md:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 right-1/2 h-72 w-72 translate-x-1/2 rounded-full bg-[#C99A3B]/25 blur-3xl"
        />
        <Sparkle
          className="top-8 right-[10%] h-6 w-6 md:h-8 md:w-8"
          color="#FBD68B"
        />
        <Heart
          className="bottom-10 left-[10%] h-5 w-5 opacity-80 md:h-6 md:w-6"
          color="#F4A6C0"
        />
        <Sparkle className="bottom-14 right-[18%] h-4 w-4" color="#C8A5EC" />

        <h2 className="ll-display relative mx-auto max-w-3xl text-3xl font-black leading-[1.3] text-white md:text-5xl">
          {cta.title}
        </h2>
        <p className="relative mx-auto mt-4 max-w-md text-base leading-8 text-white/75 md:text-lg">
          {cta.desc}
        </p>
        <button
          type="button"
          onClick={onClick}
          className="relative mt-8 inline-block rounded-full bg-[#FBD68B] px-9 py-4 font-extrabold text-[#2B1A3F] transition-colors hover:bg-white focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FBD68B]/50"
        >
          {cta.button}
        </button>
      </div>
    </section>
  );
}

/* ================= PAGE ================= */
export default function LegginsGirlsFur() {
  const { category } = useParams();
  const data = getCategoryData(category);

  const heroKey = category === "leggins-girls-fur" ? "girls" : "women";
  const hero = heroByCategory[heroKey] || heroByCategory.women;

  const [selectedOffer, setSelectedOffer] = useState(null);
  const offersRef = useRef(null);

  const scrollToOffers = () =>
    offersRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  const scrollToOrderCollection = () =>
    document
      .getElementById("orderCollection")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });

  /*
    الإيقاع: وردي ← بنفسجي فاتح ← كريمي ← وردي ← بنفسجي ← كريمي ...
    كل سكشن بيدخل في اللي بعده بحافة مموّجة ناعمة.
  */
  return (
    <div
      dir="rtl"
      lang="ar"
      className="ll-body overflow-x-clip bg-[#FFF1F5] text-[#2B1A3F]"
    >
      <style>{FONT_CSS}</style>

      <HeroSec hero={hero} />
      <BenefitsBar benefits={data.benefits} />

      <Band tone="blush" sparkles="start">
        <ProductList category={category} />
      </Band>
      <Band tone="lavender" sparkles="start">
        <div ref={offersRef} className="scroll-mt-4">
          <OffersSection
            sectionKey={data.key}
            setSelectedOffer={setSelectedOffer}
            scrollToOrderCollection={scrollToOrderCollection}
          />
        </div>
      </Band>

      {data.material && (
        <Band tone="lavender" sparkles="end">
          <MaterialSec material={data.material} />
        </Band>
      )}
      <Band tone="cream" id="orderCollection" sparkles="end">
        <OrderCollection
          selectedOffer={selectedOffer}
          scrollToOffers={scrollToOffers}
          categoryKey={category}
        />
      </Band>

      {data.realLife && (
        <Band tone="cream" sparkles="start">
          <RealLifeLL
            title={data.realLife.title}
            subtitle={data.realLife.subtitle}
            images={data.realLife.images}
            video={data.realLife.video}
          />
        </Band>
      )}

      <Band tone="blush" sparkles="end">
        <SizeTableLL category={category} />
      </Band>

      <Band tone="blush" sparkles="start">
        <FAQ />
      </Band>

      <Band tone="lavender" sparkles="none">
        <FinalCta cta={data.finalCta} onClick={scrollToOffers} />
      </Band>
    </div>
  );
}

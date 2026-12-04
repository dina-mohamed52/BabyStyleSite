import { useEffect, useRef, useState } from "react";
import {
  Sun,
  Snowflake,
  ArrowLeft,
  Star,
  Heart,
  Shield,
  Truck,
  CreditCard,
  Sparkles,
  ShoppingBag,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import BestSellers from "../ui/BestSellerCard";

/* ---------- scroll reveal (no external animation library) ---------- */
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    // Fallback: لو IntersectionObserver مش مدعوم، خلي المحتوى ظاهر فورًا
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    // دلوقتي بس نفعّل كلاس الإخفاء (reveal)
    setSupported(true);

    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.unobserve(el);
        }
      },
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return [ref, visible, supported];
}

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, visible, supported] = useReveal();
  return (
    <div
      ref={ref}
      className={`${supported ? "reveal" : ""} ${
        visible ? "reveal-visible" : ""
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ---------- helper: Cloudinary optimization ---------- */
// بيضيف تحويلات Cloudinary لو الرابط من cloudinary ومفيهوش تحويلات أصلاً
function optimizeImage(url, width = 500, height = 625) {
  if (!url || !url.includes("res.cloudinary.com")) return url;
  if (url.includes("/upload/w_") || url.includes("/upload/c_")) return url;
  return url.replace(
    "/upload/",
    `/upload/w_${width},h_${height},c_fill,q_auto,f_auto/`,
  );
}

/* ---------- content ---------- */
const SEASONS = {
  summer: {
    key: "summer",
    name: "صيفي",
    nameEn: "Summer",
    icon: Sun,
    accent: "#F472B6", // Baby Pink
    accentDark: "#DB2777",
    soft: "#FCE7F3",
    softLight: "#FDF2F8",
    tagline: "إطلالات منعشة بألوان البينك الناعمة",
    categories: [
      {
        id: 4,
        name: " ملابس صيفي",
        nameEn: " توبات وليجن صيفي شيك",
        path: "/clothes",
        image:
          "https://res.cloudinary.com/cj2kp1ke/image/upload/v1789721108/WhatsApp_Image_2026-07-03_at_4.57.05_AM.jpg",
        items: "8+ منتج",
        badge: "جديد",
      },
      {
        id: 1,
        name: "بندانات وتربونات",
        nameEn: "بندانات وتربونات واطقم صيفية",
        path: "/Turbon",
        image:
          "https://images.baby-style-store.com/%D8%A8%D9%86%D8%AF%D9%86%D8%A7%D8%AA/photo_5_2026-09-13_16-19-41.jpg",
        items: "7+ منتج",
        badge: "الأكثر مبيعاً",
      },
      {
        id: 2,
        name: "هاف كولون",
        nameEn: " هاف كولونات صيفي شيك",
        path: "/SummerHalfColon",
        image:
          "https://images.baby-style-store.com/%D9%87%D8%A7%D9%81%20%D9%83%D9%88%D9%84%D9%88%D9%86/%D9%87%D8%A7%D9%81%20%D9%81%D9%8A%D9%88%D9%86%D9%83%D8%A9/ChatGPT%20Image%2023%20%D9%8A%D9%88%D9%86%D9%8A%D9%88%202026%D8%8C%2009_53_50%20%D8%B5.png",
        items: "3+ منتج",
        badge: "جديد",
      },
      {
        id: 3,
        name: " كولونات صيفي",
        nameEn: " كولونات وليجن صيفي شيك",
        path: "/SummerColon",
        image:
          "https://images.baby-style-store.com/%D9%83%D9%88%D9%84%D9%88%D9%86%D8%A7%D8%AA%20%D8%B5%D9%8A%D9%81%D9%8A/WhatsApp%20Image%202026-09-14%20at%209.00.00%20AM%20(1).jpeg",
        items: "8+ منتج",
        badge: "تخفيضات",
      },
    ],
  },
  winter: {
    key: "winter",
    name: "شتوي",
    nameEn: "Winter",
    icon: Snowflake,
    accent: "#60A5FA", // Baby Blue
    accentDark: "#2563EB",
    soft: "#DBEAFE",
    softLight: "#EFF6FF",
    tagline: "دفء وأناقة بأجواء دافئة وإطلالة ناعمة",
    categories: [
       {
        id: 7,
        name: " ليجنز مبطنة فرو وشربات دفاية حريمي وبناتي ",
        nameEn: "Winter Lined",
        path: "/LegginsLinedGHome",
        image:
  "https://images.baby-style-store.com/%D9%84%D9%8A%D8%AC%D9%86%20%D9%81%D8%B1%D9%88%20%D8%A8%D9%86%D8%A7%D8%AA%D9%8A%2B%20%D8%B4%D8%B1%D8%A8%D8%A7%D8%AA%20%D8%AF%D9%81%D8%A7%D9%8A%D8%A9/%D9%84%D9%8A%D8%AC%D9%86%20%D9%81%D8%B1%D9%88%20%D8%A8%D9%86%D8%A7%D8%AA%D9%8A/fleece_tights_four_colors.webp",

        items: "14+ منتج",
        badge: "جديد ",
      },
      {
        id: 4,
        name: "كولونات رسومات شتوية",
        nameEn: "Winter Collection ",
        path: "/WinterCollection",
        image:
          "https://res.cloudinary.com/xvhexfbn/image/upload/v1792680505/WhatsApp_Image_2026-09-11_at_7.07.24_AM.jpg",
        items: "10+ منتج",
        badge: "الأكثر طلباً",
      },
      {
        id: 5,
        name: "كولونات مبطنه ",
        nameEn: "Winter Lined",
        path: "/winterHomePage",
        image:
          "https://images.baby-style-store.com/%D9%83%D9%88%D9%84%D9%88%D9%86%D8%A7%D8%AA%20%D8%B3%D8%A7%D8%AF%D9%87%20%D9%85%D8%A8%D8%B7%D9%86%D9%87/WhatsApp%20Image%202026-10-02%20at%209.57.42%20AM.jpeg",
        items: "14+ منتج",
        badge: "جودة عالية",
      },
      {
        id: 6,
        name: " ليجينز مضلع خريفي",
        nameEn: "Leggings",
        subtitle: "مرن ومريح زي الحرير",
        description:
          "قصة مريحة بتخلي بنوتتك تلعب وتجري من غير ما تحس بأي ضيق",
        count: "٢٤",
        countLabel: "منتج",
        note: "الأكثر مبيعاً",
        warmth: 3,
        tint: "#EDE4FF",
        accent: "#9B7BE8",
        accentLight: "#F5EEFF",
        emoji: "🎀",
        items: "14+ منتج",
        badge: "مستوي جديد من الراحة",
        image:
          "https://images.baby-style-store.com/%D9%84%D9%8A%D8%AC%D9%86%20%D8%B1%D9%8A%D8%A8/photo_1_2026-09-03_01-04-55.jpg",
        path: "/clothes/legging",
      },
      
    ],
  },
};

const STATS = [
  { icon: Truck, label: "توصيل سريع", value: "خلال 5 أيام" },
  { icon: Shield, label: "ضمان الجودة", value: "أفضل الخامات" },
  { icon: CreditCard, label: "دفع آمن", value: "طرق متعددة" },
  { icon: Heart, label: "رضا العملاء", value: "98% رضا" },
];

/* ---------- page********************** ---------- */
export default function MainPage() {
  const [season, setSeason] = useState("winter");
  const [toast, setToast] = useState(null);
  const active = SEASONS[season];

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 1800);
    return () => clearTimeout(t);
  }, [toast]);

  const navigate = useNavigate();

  const go = (path, label) => {
    setToast(`فتح: ${label}`);
    navigate(path);
  };

  return (
    <div dir="rtl" className="mp-root">
      <style>{`
        .mp-root {
          --paper: #F8FAFC;
          --paper-deep: #F1F5F9;
          --ink: #1E293B;
          --ink-soft: #64748B;
          --brand: #EC4899;
          --brand-light: #F472B6;
          --brand-dark: #BE185D;
          --summer: #F472B6;
          --summer-soft: #FCE7F3;
          --summer-light: #FDF2F8;
          --winter: #60A5FA;
          --winter-soft: #DBEAFE;
          --winter-light: #EFF6FF;
          font-family: 'Tajawal', sans-serif;
          background: var(--paper);
          color: var(--ink);
          min-height: 100vh;
          overflow-x: hidden;
        }
        .mp-display { font-family: 'Baloo Bhaijaan 2', 'Tajawal', sans-serif; }

        .reveal { opacity: 0; transform: translateY(22px); transition: opacity .7s ease, transform .7s ease; }
        .reveal-visible { opacity: 1; transform: translateY(0); }

        @keyframes swing { 0%, 100% { transform: rotate(-3deg); } 50% { transform: rotate(3deg); } }
        .mp-tag { animation: swing 4.5s ease-in-out infinite; transform-origin: top center; }

        @keyframes drift { 0% { transform: translateY(0) translateX(0); } 50% { transform: translateY(-10px) translateX(4px); } 100% { transform: translateY(0) translateX(0); } }
        .mp-drift { animation: drift 6s ease-in-out infinite; }

        .mp-toggle-thumb { transition: transform .35s cubic-bezier(.65,0,.35,1); }

        /* ✅ FIX: بطاقة صورة بدون content-visibility / contain-intrinsic-size */
        .mp-card-img-wrapper {
          border-radius: 26px 26px 26px 64px;
          position: relative;
          aspect-ratio: 4 / 5;
          overflow: hidden;
          background: var(--paper-deep);
        }
        .mp-card-img-wrapper img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
        }

        .mp-card { transition: transform .45s ease, box-shadow .45s ease; }
        .mp-card:hover { transform: translateY(-6px); }

        .mp-tagshape { clip-path: polygon(18% 0, 100% 0, 100% 100%, 18% 100%, 0 50%); }

        .mp-rack-line { background: linear-gradient(90deg, transparent, var(--brand-light) 20%, var(--brand-light) 80%, transparent); height: 2px; }

        .mp-gradient-text {
          background: linear-gradient(135deg, var(--summer), var(--winter));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        /* ========== GRID SYSTEM ========== */
        /* Default: 3 columns for desktop */
        .mp-cards-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        /* Tablet: 2 columns */
        @media (max-width: 1024px) {
          .mp-cards-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }
        }

        /* Mobile: 2 columns with smaller spacing */
        @media (max-width: 768px) {
          .mp-cards-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 12px;
          }
          .mp-card-img-wrapper {
            aspect-ratio: 3 / 4;
            border-radius: 18px 18px 18px 40px;
          }
          .mp-card {
            border-radius: 20px;
          }
          .mp-card .p-5 {
            padding: 12px;
          }
          .mp-card h4 {
            font-size: 14px !important;
          }
          .mp-card .text-xs {
            font-size: 10px !important;
          }
          .mp-card .text-sm {
            font-size: 11px !important;
          }
          .mp-card .mp-tagshape {
            padding: 4px 10px;
          }
          .mp-card .mp-tagshape span {
            font-size: 9px !important;
          }
          .mp-card .absolute.inset-0 .bg-white\\/95 {
            padding: 8px 14px;
            font-size: 11px;
          }
          .mp-card .flex.items-center.gap-1 .w-4 {
            width: 14px;
            height: 14px;
          }
          .mp-card .border-t {
            margin-top: 8px;
            padding-top: 8px;
          }
          .mp-card .w-4.h-4 {
            width: 14px;
            height: 14px;
          }
          /* ✅ خفف الأنيميشن على الموبايل */
          .mp-drift, .mp-tag { animation: none !important; }
        }

        /* Small mobile: keep 2 columns but smaller */
        @media (max-width: 480px) {
          .mp-cards-grid {
            gap: 10px;
          }
          .mp-card-img-wrapper {
            aspect-ratio: 4 / 5;
            border-radius: 14px 14px 14px 30px;
          }
          .mp-card .p-5 {
            padding: 10px;
          }
          .mp-card h4 {
            font-size: 12px !important;
          }
          .mp-card .text-xs {
            font-size: 9px !important;
          }
          .mp-card .text-sm {
            font-size: 10px !important;
          }
          .mp-card .mp-tagshape {
            padding: 3px 8px;
          }
          .mp-card .mp-tagshape span {
            font-size: 8px !important;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .mp-tag, .mp-drift, .reveal, .mp-card, .mp-toggle-thumb { animation: none !important; transition: none !important; }
          .reveal { opacity: 1; transform: none; }
        }
      `}</style>

      {/* toast */}
      <div
        className="fixed top-5 left-1/2 -translate-x-1/2 z-50 transition-all duration-300"
        style={{
          opacity: toast ? 1 : 0,
          pointerEvents: "none",
          transform: toast ? "translate(-50%, 0)" : "translate(-50%, -12px)",
        }}
        aria-hidden={!toast}
      >
        <div className="bg-[var(--ink)] text-white text-sm px-5 py-2.5 rounded-full shadow-xl">
          {toast}
        </div>
      </div>

      {/* HERO — Baby Pink & Baby Blue Blend */}
      <section className="relative pt-16 pb-28 px-4 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(115deg, ${SEASONS.summer.soft} 0%, ${SEASONS.summer.soft} 42%, var(--paper) 50%, ${SEASONS.winter.soft} 58%, ${SEASONS.winter.soft} 100%)`,
          }}
        />
        <div
          className="mp-drift absolute rounded-full opacity-50"
          style={{
            top: "8%",
            right: "8%",
            width: 120,
            height: 120,
            background: "radial-gradient(circle, #FBCFE8 0%, transparent 70%)",
          }}
        />
        <div
          className="mp-drift absolute rounded-full opacity-40"
          style={{
            bottom: "12%",
            left: "10%",
            width: 100,
            height: 100,
            background: "radial-gradient(circle, #BFDBFE 0%, transparent 70%)",
          }}
        />
        <Sun
          className="mp-drift absolute w-6 h-6 opacity-30"
          style={{
            top: "20%",
            left: "12%",
            color: "var(--summer)",
            animationDelay: "0.5s",
          }}
        />
        <Snowflake
          className="mp-drift absolute w-6 h-6 opacity-30"
          style={{
            top: "30%",
            right: "15%",
            color: "var(--winter)",
            animationDelay: "1.5s",
          }}
        />

        <div className="relative max-w-4xl mx-auto text-center">
          <div className="mp-tag inline-block mb-6">
            <div className="w-px h-8 bg-[var(--brand-light)] mx-auto opacity-40" />
            <div className="mp-tagshape bg-white/90 backdrop-blur-sm shadow-lg px-6 py-2 flex items-center gap-2 border border-[var(--brand-light)]/30">
              <Sparkles className="w-4 h-4" style={{ color: "var(--brand)" }} />
              <span
                className="text-xs font-bold tracking-wide"
                style={{ color: "var(--brand)" }}
              >
                تشكيلة الموسم
              </span>
            </div>
          </div>

          <h1 className="mp-display text-4xl md:text-6xl font-bold mb-5 leading-[1.15]">
            خزانة أطفالك جاهزة
            <br />
            <span className="mp-gradient-text">لكل فصل</span>
          </h1>
          <p className="text-[var(--ink-soft)] text-lg md:text-xl max-w-xl mx-auto mb-9">
            من دفء الشتاء إلى نسمة الصيف، قطع مختارة بعناية لراحة صغارك
            وأناقتهم.
          </p>
          <button
            onClick={() =>
              document
                .getElementById("seasons")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="px-9 py-3.5 rounded-full font-bold text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
            style={{
              background:
                "linear-gradient(135deg, var(--summer), var(--brand-light), var(--winter))",
            }}
          >
            استكشفي المجموعات
          </button>
        </div>
      </section>

      {/* SEASON TOGGLE + CATEGORIES */}
      <section id="seasons" className="px-4 py-16 md:py-20">
        <div className="max-w-6xl mx-auto">
          <Reveal className="text-center mb-10">
            <p
              className="text-xs font-bold tracking-[0.2em] mb-2"
              style={{ color: "var(--brand)" }}
            >
              اختاري الموسم
            </p>
            <h2 className="mp-display text-2xl md:text-3xl font-bold">
              أي <span className="mp-gradient-text">فصل</span> تبحثين عنه اليوم؟
            </h2>
          </Reveal>

          <Reveal className="flex justify-center mb-10" delay={80}>
            <div
              className="relative flex rounded-full p-1.5 shadow-inner"
              style={{ background: "var(--paper-deep)" }}
            >
              <div
                className="mp-toggle-thumb absolute top-1.5 bottom-1.5 rounded-full shadow-md"
                style={{
                  width: "calc(50% - 6px)",
                  background:
                    season === "summer"
                      ? "linear-gradient(135deg, var(--summer), var(--brand-light))"
                      : "linear-gradient(135deg, var(--winter), #93BBFC)",
                  transform:
                    season === "summer"
                      ? "translateX(0%)"
                      : "translateX(-100%)",
                  right: "6px",
                }}
              />
              {["summer", "winter"].map((key) => {
                const s = SEASONS[key];
                const Icon = s.icon;
                const isActive = season === key;
                return (
                  <button
                    key={key}
                    onClick={() => setSeason(key)}
                    className="relative z-10 flex items-center gap-2 px-8 py-3 rounded-full font-bold text-sm md:text-base transition-colors duration-300"
                    style={{ color: isActive ? "#fff" : "var(--ink-soft)" }}
                  >
                    <Icon className="w-4 h-4" />
                    {s.name}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={140}>
            <p className="text-center text-[var(--ink-soft)] mb-10">
              {active.tagline}
            </p>
          </Reveal>

          {/* CARDS GRID - 3 columns desktop, 2 columns mobile */}
          <div className="mp-cards-grid">
            {active.categories.map((cat, i) => (
              <Reveal key={cat.id} delay={i * 100}>
                <div
                  onClick={() => go(cat.path, cat.name)}
                  className="mp-card group cursor-pointer bg-white rounded-3xl shadow-md hover:shadow-2xl overflow-hidden border border-[var(--brand-light)]/10"
                >
                  {/* Image container with proper sizing */}
                  <div className="mp-card-img-wrapper">
                    <img
                      src={optimizeImage(cat.image, 500, 625)}
                      alt={cat.name}
                      width={500}
                      height={625}
                      loading={i < 2 ? "eager" : "lazy"}
                      decoding="async"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src =
                          "https://via.placeholder.com/400x500/FCE7F3/EC4899?text=صورة+غير+متاحة";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute top-4 right-4">
                      <div
                        className="mp-tagshape px-4 py-1.5 shadow-md"
                        style={{ background: active.accent }}
                      >
                        <span className="text-white text-xs font-bold">
                          {cat.badge}
                        </span>
                      </div>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div
                        className="bg-white/95 backdrop-blur-sm rounded-full px-5 py-2.5 shadow-xl flex items-center gap-2 font-bold text-sm"
                        style={{ color: active.accentDark }}
                      >
                        <ShoppingBag className="w-4 h-4" />
                        تسوقي الآن
                      </div>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-start justify-between mb-1">
                      <div>
                        <h4
                          className="mp-display font-bold text-lg"
                          style={{ color: "var(--ink)" }}
                        >
                          {cat.name}
                        </h4>
                        <p className="text-xs text-[var(--ink-soft)]">
                          {cat.nameEn}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 text-amber-500 shrink-0">
                        <Star className="w-4 h-4 fill-amber-500" />
                        <span className="text-xs text-[var(--ink-soft)]">
                          4.8
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-[var(--brand-light)]/10">
                      <span className="text-sm text-[var(--ink-soft)]">
                        {cat.items}
                      </span>
                      <ArrowLeft
                        className="w-4 h-4 transition-transform group-hover:-translate-x-1"
                        style={{ color: active.accent }}
                      />
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section
        className="py-16 px-4"
        style={{ background: "var(--paper-deep)" }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="mp-rack-line mb-10" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <Reveal key={i} delay={i * 80} className="relative text-center">
                  <div
                    className="w-px mx-auto mb-2"
                    style={{
                      height: 16,
                      background: "var(--brand-light)",
                      opacity: 0.4,
                    }}
                  />
                  <div
                    className="w-12 h-12 rounded-full mx-auto flex items-center justify-center mb-3 shadow-md transition-transform hover:scale-110 duration-300"
                    style={{
                      background:
                        "linear-gradient(135deg, var(--summer-light), var(--winter-light))",
                      color: "var(--brand)",
                    }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-sm md:text-base mb-1">
                    {stat.label}
                  </h4>
                  <p className="text-[var(--ink-soft)] text-xs md:text-sm">
                    {stat.value}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
       {/* ✅ الكومبوننت المنفصل */}
                <BestSellers />

      {/* CTA */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(120deg, var(--summer-soft) 0%, var(--winter-soft) 100%)",
            opacity: 0.5,
          }}
        />
        <div className="absolute inset-0">
          {/* ✅ استبدلنا blur(100px) بـ radial-gradient أخف على الـ GPU */}
          <div
            className="absolute top-0 right-0 w-96 h-96 rounded-full"
            style={{
              background:
                "radial-gradient(circle, var(--summer-light) 0%, transparent 70%)",
              opacity: 0.6,
            }}
          />
          <div
            className="absolute bottom-0 left-0 w-96 h-96 rounded-full"
            style={{
              background:
                "radial-gradient(circle, var(--winter-light) 0%, transparent 70%)",
              opacity: 0.6,
            }}
          />
        </div>
        <Reveal className="relative max-w-3xl mx-auto text-center">
          <Sparkles
            className="w-9 h-9 mx-auto mb-4"
            style={{ color: "var(--brand)" }}
          />
          <h2 className="mp-display text-3xl md:text-4xl font-bold mb-4">
            استعدي للموسم <span className="mp-gradient-text">القادم</span>
          </h2>
          <p className="text-[var(--ink-soft)] text-lg mb-8">
            تصفحي مجموعاتنا الصيفية والشتوية واختاري الأجمل لصغارك.
          </p>
          <button
            onClick={() =>
              document
                .getElementById("seasons")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="px-9 py-3.5 rounded-full font-bold text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
            style={{
              background:
                "linear-gradient(135deg, var(--summer), var(--brand-light), var(--winter))",
            }}
          >
            استكشفي المجموعات
          </button>
        </Reveal>
      </section>
    </div>
  );
}
// src/features/legginsLinedGirls/LegginLinedGirlsHomePage.jsx
import React from "react";
import { motion, MotionConfig, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpLeft,
  Truck,
  Eye,
  RefreshCw,
  Star,
  Snowflake,
} from "lucide-react";
import BestSellers from "../../ui/BestSellerCard";

const ease = [0.22, 1, 0.36, 1];

// ─── Images ───
const IMG_WOMEN =
  "https://images.baby-style-store.com/%D9%84%D9%8A%D8%AC%D9%86%20%D9%81%D8%B1%D9%88%20%D8%AD%D8%B1%D9%8A%D9%85%D9%8A-%D8%B4%D8%B1%D8%A8%D8%A7%D8%AA%20%D8%AF%D9%81%D8%A7%D9%8A%D9%87/%D8%B4%D8%B1%D8%A8%D8%A7%D8%AA-%D8%AF%D9%81%D8%A7%D9%8A%D8%A9/%D8%AD-%D8%AF%D9%81%D8%A7%D9%8A%D9%87-%D9%85%D8%AC%D9%85%D8%B9.webp";
const IMG_GIRLS =
  "https://images.baby-style-store.com/%D9%84%D9%8A%D8%AC%D9%86%20%D9%81%D8%B1%D9%88%20%D8%A8%D9%86%D8%A7%D8%AA%D9%8A%2B%20%D8%B4%D8%B1%D8%A8%D8%A7%D8%AA%20%D8%AF%D9%81%D8%A7%D9%8A%D8%A9/%D9%84%D9%8A%D8%AC%D9%86%20%D9%81%D8%B1%D9%88%20%D8%A8%D9%86%D8%A7%D8%AA%D9%8A/fleece_tights_four_colors.webp";

// ─── MotionLink ───
const MotionLink = motion.create(Link);   // framer-motion v11+
// لو إصدار أقدم: const MotionLink = motion(Link);

// ─── Pages data ───
const pages = [
  {
    to: "/LegginsLinedGHome/leggins-women-fur",   // ✅ to مش href
    tag: "حريمي",
    title: "ليجن مبطن حريمي + شربات دفاية",
    desc: "خصر عالي ودفا طول اليوم.",
    price: "١٩٩",
    img: IMG_WOMEN,
  },
  {
    to: "/LegginsLinedGHome/leggins-girls-fur",   // ✅ to مش href
    tag: "بناتي",
    title: "ليجن مبطن بناتي + شربات دفاية",
    desc: "بطانة فرو ناعمة للعب والجري.",
    price: "١٤٩",
    img: IMG_GIRLS,
  },
];

// ═══════════════════════════════════════════

function Hero() {
  const { scrollY } = useScroll();
  const yImage = useTransform(scrollY, [0, 600], [0, 60]);
  const scale = useTransform(scrollY, [0, 600], [1, 1.06]);

  return (
    <section className="relative w-full overflow-hidden bg-[#1C1C19]">
      <div className="relative h-[88vh] min-h-[560px] md:h-[92vh] md:min-h-[680px]">
        {/* Image full-bleed + parallax */}
        <motion.div style={{ y: yImage, scale }} className="absolute inset-0">
          <img
            src={IMG_WOMEN}
            alt="ليجن مبطن"
            className="w-full h-full object-cover object-[center_65%]"
          />
        </motion.div>

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20 md:bg-gradient-to-l md:from-black md:via-black/60 md:to-black/10" />

        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-end px-6 pb-10 md:px-16 md:pb-16 lg:px-20 lg:pb-20 text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="max-w-[620px]"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur px-3 py-1 text-[11px] md:text-[12px] font-medium mb-4 md:mb-5">
              <Snowflake size={12} />
              Winter 2026
            </span>

            <h1 className="text-[clamp(2.2rem,10vw,3.6rem)] md:text-[clamp(3.2rem,5.5vw,5rem)] font-semibold leading-[1.05] md:leading-[0.98] tracking-tight mb-3 md:mb-5">
              دفا بشياكة
              <br />
              <span className="text-[#D7ED7C]">لكِ ولبنوتك.</span>
            </h1>

            <p className="text-[14px] md:text-[16px] text-white/70 leading-relaxed mb-6 md:mb-8 max-w-[340px] md:max-w-[440px]">
              ليجن مبطن وشربات دفاية — خامات ناعمة ومقاسات مظبوطة.
            </p>

            <div className="flex items-center gap-5 flex-wrap">
              <a
                href="#collections"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-white text-[#1C1C19] px-6 md:px-7 text-[14px] font-bold active:scale-95 hover:bg-[#D7ED7C] transition-all"
              >
                تسوقي الآن
                <ArrowLeft
                  size={16}
                  strokeWidth={2.4}
                  className="transition-transform group-hover:-translate-x-1"
                />
              </a>
              <a
                href="#best"
                className="text-[13px] md:text-[14px] font-medium text-white/70 hover:text-white transition-colors border-b border-white/20 hover:border-white pb-1"
              >
                الأكثر مبيعاً
              </a>
            </div>

            {/* Trust row */}
            <div className="hidden md:flex items-center gap-6 mt-10 text-[12px] text-white/50">
              {[
                { Icon: Truck, text: "شحن 5 أيام" },
                { Icon: Eye, text: "معاينة قبل الاستلام" },
                { Icon: RefreshCw, text: " استبدال في حاله الديفوه " },
              ].map(({ Icon, text }, i) => (
                <React.Fragment key={text}>
                  <div className="flex items-center gap-1.5">
                    <Icon size={13} strokeWidth={2} />
                    {text}
                  </div>
                  {i < 2 && (
                    <span className="w-1 h-1 rounded-full bg-white/30" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Floating rating card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.8, ease }}
          className="absolute top-20 left-4 md:top-24 md:left-auto md:right-12 bg-white/95 backdrop-blur rounded-2xl px-3 py-2 md:px-4 md:py-2.5 flex items-center gap-2 shadow-lg"
        >
          <Star
            size={12}
            fill="#1C1C19"
            className="text-[#1C1C19] md:w-[14px] md:h-[14px]"
          />
          <span className="text-[11px] md:text-[12px] font-bold text-[#1C1C19]">
            ٤.٩
          </span>
          <span className="text-[10px] md:text-[11px] text-[#5A5C5C]">
            · ٢٤٠ تقييم
          </span>
        </motion.div>

        {/* Floating cozy badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 1, ease }}
          className="hidden md:flex absolute bottom-16 right-12 bg-[#D7ED7C] rounded-2xl px-4 py-3 shadow-lg items-center gap-3"
        >
          <div className="w-9 h-9 rounded-full bg-[#1C1C19] flex items-center justify-center">
            <Snowflake size={16} className="text-[#D7ED7C]" strokeWidth={2.4} />
          </div>
          <div className="leading-tight">
            <div className="text-[11px] font-bold text-[#1C1C19]">
              دفا ٥ درجات
            </div>
            <div className="text-[10px] text-[#3F4C00]/70">مختبرة فعلياً</div>
          </div>
        </motion.div>
      </div>

      {/* Bottom marquee strip */}
      <div className="relative bg-[#1C1C19] border-t border-white/10 py-3 overflow-hidden">
        <div className="flex gap-8 animate-marquee whitespace-nowrap text-white/40 text-[11px] font-medium">
          {[...Array(2)].map((_, k) => (
            <React.Fragment key={k}>
              <span>✦ ليجن مبطن حريمي</span>
              <span>✦ ليجن مبطن بناتي</span>
              <span>✦ شربات دفاية</span>
              <span>✦اسعار خاصه لطلبات الجمله</span>
              <span>✦ ضمان ضد عيوب الصناعه </span>
              <span>✦ خامات ناعمة</span>
            </React.Fragment>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
      `}</style>
    </section>
  );
}

// ─── Page card ───
function PageCard({ page, index }) {
  return (
    <MotionLink
      to={page.to}                                  /* ✅ to مش href */
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease }}
      className="group relative block aspect-[4/5] overflow-hidden rounded-[28px] bg-[#EBE8E3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A53656]"
    >
      <img
        src={page.img}
        alt={page.title}
        className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#1C1C19] backdrop-blur">
        {page.tag}
      </span>
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white">
        <div>
          <h3 className="text-xl font-semibold leading-tight">{page.title}</h3>
          <p className="mt-1 text-[13px] text-white/80">{page.desc}</p>
          <p className="mt-3 text-[13px]">
            يبدأ من <span className="text-base font-bold">{page.price}</span>{" "}
            ج.م
          </p>
        </div>
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#1C1C19] transition-colors group-hover:bg-[#A53656] group-hover:text-white">
          <ArrowUpLeft size={18} strokeWidth={2.2} />
        </span>
      </div>
    </MotionLink>
  );
}

// ─── Page ───
export default function LegginLinedGirlsHomePage() {
  return (
    <MotionConfig reducedMotion="user">
      <div
        dir="rtl"
        lang="ar"
        className="min-h-screen overflow-x-hidden bg-[#FDF9F4] text-[#1C1C19]"
        style={{ fontFamily: "'Readex Pro', 'Rubik', sans-serif" }}
      >
        <style>{`@import url('https://fonts.googleapis.com/css2?family=Readex+Pro:wght@300;400;500;600&display=swap');`}</style>

        <main>
          <Hero />

          <section
            id="collections"
            className="mx-auto max-w-[1200px] px-6 py-16 md:py-20"
          >
            <div className="mb-8 flex items-end justify-between gap-4">
              <h2 className="text-[clamp(1.6rem,3.5vw,2.4rem)] font-medium tracking-tight">
                اختاري القسم
              </h2>
              <p className="hidden max-w-[300px] text-[14px] font-light text-[#5A5C5C] sm:block">
                كل قسم له صفحته بكل الألوان والمقاسات.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
              {pages.map((p, i) => (
                <PageCard key={p.to} page={p} index={i} />   /* ✅ key={p.to} */
              ))}
            </div>
          </section>

          {/* ✅ الكومبوننت المنفصل */}
          <BestSellers />
        </main>
      </div>
    </MotionConfig>
  );
}
import React, { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowLeft,
  Truck,
  Eye,
  RefreshCw,
  Star,
  Snowflake,
} from "lucide-react";
import { defaultHero } from "./heroData";

<link
  href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800&display=swap"
  rel="stylesheet"
/>;

const ease = [0.22, 1, 0.36, 1];

// ألوان فاتحة هادية
const C = {
  bg: "#FAF7F2", // أوف وايت دافئ
  cream: "#F5EFE6", // كريمي
  blush: "#F2E4D8", // بيج وردي فاتح
  terracotta: "#D89B7A", // تراكوتا هادي
  terracottaSoft: "#E8B89E",
  gold: "#C9A96E", // ذهبي باهت
  ink: "#3D2E26", // بني غامق دافئ (مش أسود)
  muted: "#8A7A6E", // رمادي دافئ
};

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

const trust = [
  { Icon: Truck, text: "شحن 5 أيام" },
  { Icon: Eye, text: "معاينة قبل الاستلام" },
  { Icon: RefreshCw, text: "استبدال في حالة العيب" },
];

const marqueeItems = [
  "ليجن مبطن حريمي",
  "ليجن مبطن بناتي",
  "شربات دفاية",
  "أسعار خاصة لطلبات الجملة",
  "ضمان ضد عيوب الصناعة",
  "خامات ناعمة",
];

export default function HeroSec({ hero = defaultHero }) {
  const { scrollY } = useScroll();
  const yBg = useTransform(scrollY, [0, 600], [0, 80]);
  const scale = useTransform(scrollY, [0, 600], [1, 1.08]);

  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [reduced, setReduced] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const saveData = navigator.connection?.saveData;
    setReduced(prefersReduced);
    if (prefersReduced || saveData) setVideoFailed(true);
  }, []);

  return (
    <section
      dir="rtl"
      className="relative w-full overflow-hidden"
      style={{
        backgroundColor: C.bg,
        color: C.ink,
        fontFamily:
          "'Tajawal', 'IBM Plex Sans Arabic', 'Segoe UI', system-ui, sans-serif",
      }}
    >
      <div className="relative h-[92vh] min-h-[620px] md:h-screen md:min-h-[720px]">
        {/* ===== الفيديو/الصورة ===== */}
        <motion.div
          style={reduced ? undefined : { y: yBg, scale }}
          className="absolute inset-0"
        >
          <img
            src={hero.image}
            alt={hero.titleLine1}
            aria-hidden="true"
            className={`h-full w-full object-cover object-[center_60%] transition-opacity duration-1000 ${
              videoReady ? "opacity-0" : "opacity-100"
            }`}
          />
        </motion.div>

        {!videoFailed && (
          <video
            ref={videoRef}
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ${
              videoReady ? "opacity-100" : "opacity-0"
            }`}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={hero.image}
            onCanPlay={() => setVideoReady(true)}
            onError={() => setVideoFailed(true)}
            aria-hidden="true"
          >
            <source src={hero.video} type="video/mp4" />
          </video>
        )}

        {/* Overlay فاتح — مش غامق */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to top,
              rgba(250,247,242,0.95) 0%,
              rgba(250,247,242,0.7) 30%,
              rgba(250,247,242,0.25) 60%,
              rgba(250,247,242,0.05) 100%)`,
          }}
        />
        <div
          className="absolute inset-0 hidden md:block"
          style={{
            background: `linear-gradient(to left,
              rgba(250,247,242,0.92) 0%,
              rgba(250,247,242,0.55) 35%,
              rgba(250,247,242,0.15) 70%,
              transparent 100%)`,
          }}
        />

        {/* ===== الكونتنت ===== */}
        <div className="absolute inset-0 flex flex-col justify-end mt-12 px-6 pb-16 md:justify-center md:px-16 md:pb-0 lg:px-24">
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="max-w-[640px]"
          >
            {/* Badge */}
            <motion.span
              variants={item}
              className="mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[12px] font-bold backdrop-blur-md md:text-[13px]"
              style={{
                backgroundColor: "rgba(242,228,216,0.7)",
                borderColor: "rgba(216,155,122,0.35)",
                color: C.terracotta,
              }}
            >
              <Snowflake size={13} aria-hidden="true" />
              {hero.badge}
            </motion.span>

            {/* Title */}
            <motion.h1
              variants={item}
              className="mb-5 text-[clamp(2.4rem,10vw,4rem)] font-extrabold leading-[1.1] tracking-tight md:text-[clamp(3.4rem,5.5vw,5.2rem)]"
              style={{ color: C.ink }}
            >
              {hero.titleLine1}
              <br />
              <span
                style={{
                  background: `linear-gradient(135deg, ${C.terracotta} 10%, ${C.gold} 90%)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  display: "inline-block",
                }}
              >
                {hero.titleLine2}
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={item}
              className="mb-8 max-w-[440px] text-[15px] leading-[1.9] md:mb-10 md:text-[17px]"
              style={{ color: C.muted }}
            >
              {hero.description}
            </motion.p>

            {/* CTA */}
            <motion.div
              variants={item}
              className="flex flex-wrap items-center gap-x-6 gap-y-4"
            >
              <a
                href={hero.ctaHref}
                className="group inline-flex h-[56px] items-center gap-3 rounded-full ps-8 pe-2 text-[15px] font-bold shadow-[0_18px_40px_-15px_rgba(216,155,122,0.5)] transition-all duration-300 hover:brightness-105 active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
                style={{
                  backgroundColor: C.terracotta,
                  color: "#FFFFFF",
                  outlineColor: C.terracotta,
                }}
              >
                {hero.ctaText}
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-full transition-transform duration-300 group-hover:-translate-x-1"
                  style={{ backgroundColor: C.ink, color: C.terracottaSoft }}
                >
                  <ArrowLeft size={18} strokeWidth={2.4} aria-hidden="true" />
                </span>
              </a>

              <a
                href={hero.secondaryHref}
                className="border-b-2 pb-1 text-[14px] font-bold transition-colors md:text-[15px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
                style={{
                  color: C.ink,
                  borderColor: "rgba(216,155,122,0.4)",
                  outlineColor: C.terracotta,
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.borderColor = C.terracotta)
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.borderColor = "rgba(216,155,122,0.4)")
                }
              >
                {hero.secondaryText}
              </a>
            </motion.div>

            {/* Trust Row */}
            <motion.ul
              variants={item}
              className="mt-12 hidden items-center gap-8 text-[12px] md:flex"
              style={{ color: C.muted }}
            >
              {trust.map(({ Icon, text }, i) => (
                <React.Fragment key={text}>
                  <li className="flex items-center gap-2">
                    <Icon
                      size={14}
                      strokeWidth={2}
                      aria-hidden="true"
                      style={{ color: C.terracotta }}
                    />
                    {text}
                  </li>
                  {i < trust.length - 1 && (
                    <span
                      className="h-1 w-1 rounded-full"
                      style={{ backgroundColor: "rgba(216,155,122,0.4)" }}
                    />
                  )}
                </React.Fragment>
              ))}
            </motion.ul>
          </motion.div>
        </div>

        {/* كارت التقييم — فاتح */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.9, ease }}
          className="absolute left-6 top-24 flex items-center gap-2.5 rounded-2xl border px-4 py-2.5 shadow-lg backdrop-blur-md md:left-auto md:right-10 md:top-28 md:px-5 md:py-3"
          style={{
            backgroundColor: "rgba(255,255,255,0.85)",
            borderColor: "rgba(216,155,122,0.3)",
          }}
        >
          <span className="flex items-center gap-0.5" aria-hidden="true">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={13} fill={C.gold} strokeWidth={0} />
            ))}
          </span>
          <span
            className="text-[14px] font-extrabold leading-none"
            style={{ color: C.ink }}
          >
            {hero.rating}
          </span>
          <span className="text-[12px] leading-none" style={{ color: C.muted }}>
            · {hero.reviews} تقييم
          </span>
        </motion.div>

        {/* بادج "دفا 5 درجات" */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 1.1, ease }}
          className="absolute bottom-24 right-10 hidden items-center gap-3 rounded-2xl px-4 py-3 shadow-lg md:flex"
          style={{ backgroundColor: C.blush }}
        >
          <span
            className="flex h-10 w-10 items-center justify-center rounded-full"
            style={{ backgroundColor: C.terracotta }}
          >
            <Snowflake
              size={18}
              strokeWidth={2.4}
              style={{ color: "#FFFFFF" }}
            />
          </span>
          <div className="leading-tight">
            <div
              className="text-[12px] font-extrabold"
              style={{ color: C.ink }}
            >
              دفا 5 درجات
            </div>
            <div className="text-[11px]" style={{ color: C.muted }}>
              مختبرة فعلياً
            </div>
          </div>
        </motion.div>
      </div>

      {/* ===== Marquee ===== */}
      <div
        dir="ltr"
        aria-hidden="true"
        className="marquee-mask relative overflow-hidden py-4"
        style={{
          backgroundColor: C.cream,
          borderTop: `1px solid rgba(216,155,122,0.2)`,
        }}
      >
        <div className="animate-marquee flex w-max">
          {[0, 1].map((k) => (
            <div
              key={k}
              dir="rtl"
              className="flex shrink-0 items-center gap-8 pe-8"
            >
              {marqueeItems.map((t) => (
                <span
                  key={t}
                  className="flex items-center gap-8 whitespace-nowrap text-[13px] font-bold"
                  style={{ color: C.muted }}
                >
                  {t}
                  <span style={{ color: C.terracotta }}>✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .animate-marquee { animation: marquee 40s linear infinite; }
        .marquee-mask:hover .animate-marquee { animation-play-state: paused; }
        .marquee-mask {
          -webkit-mask-image: linear-gradient(to right, transparent, #000 6%, #000 94%, transparent);
                  mask-image: linear-gradient(to right, transparent, #000 6%, #000 94%, transparent);
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-marquee { animation: none; }
        }
      `}</style>
    </section>
  );
}

// src/features/legginsLinedGirls/LegginLinedGirlsHomePage.jsx
import React from "react";
import {
  motion,
  MotionConfig,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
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
const MotionLink = motion.create(Link); // framer-motion v11+
// لو إصدار أقدم: const MotionLink = motion(Link);

// ─── Pages data ───
const pages = [
  // {
  //   to: "/LegginsLinedGHome/leggins-women-fur",
  //   tag: "حريمي",
  //   title: "ليجن مبطن حريمي + شربات دفاية",
  //   desc: "خصر عالي ودفا طول اليوم.",
  //   price: "١٩٩",
  //   img: IMG_WOMEN,
  // },
  {
    to: "/LegginsLinedGHome/leggins-girls-fur",
    tag: "بناتي",
    title: "ليجن مبطن بناتي + شربات دفاية",
    desc: "بطانة فرو ناعمة للعب والجري.",
    price: "١٤٩",
    img: IMG_GIRLS,
  },
];

// ─── Motion variants (حركة واحدة منظمة بدل حركات متفرقة) ───
const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.25 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};
const lineUp = {
  hidden: { y: "110%" },
  show: { y: 0, transition: { duration: 0.9, ease } },
};

// ═══════════════════════════════════════════
// شريط تقدم القراءة
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX, transformOrigin: "100% 50%" }} // يبدأ من اليمين (RTL)
      className="fixed inset-x-0 top-0 z-[60] h-[3px] bg-[#A53656]"
    />
  );
}

// ═══════════════════════════════════════════

function Hero() {
  const { scrollY } = useScroll();
  const yImage = useTransform(scrollY, [0, 600], [0, 60]);
  const scale = useTransform(scrollY, [0, 600], [1, 1.06]);
  const yText = useTransform(scrollY, [0, 500], [0, -28]);
  const fadeOut = useTransform(scrollY, [0, 480], [1, 0.25]);

  return (
    <section className="relative w-full overflow-hidden bg-[#1C1C19]">
      <div className="relative h-[88vh] min-h-[560px] md:h-[92vh] md:min-h-[680px]">
        {/* Image: زوم هادي عند التحميل + parallax مع السكرول */}
        <motion.div
          initial={{ scale: 1.14 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.2, ease }}
          className="absolute inset-0"
        >
          <motion.div style={{ y: yImage, scale }} className="absolute inset-0">
            <img
              src={IMG_WOMEN}
              alt="ليجن مبطن"
              className="h-full w-full object-cover object-[center_65%]"
            />
          </motion.div>
        </motion.div>

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20 md:bg-gradient-to-l md:from-black md:via-black/60 md:to-black/10" />

        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-end px-6 pb-10 text-white md:px-16 md:pb-16 lg:px-20 lg:pb-20">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            style={{ y: yText, opacity: fadeOut }}
            className="max-w-[620px]"
          >
            <motion.span
              variants={fadeUp}
              className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium backdrop-blur md:mb-5 md:text-[12px]"
            >
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
                className="inline-flex"
              >
                <Snowflake size={12} />
              </motion.span>
              Winter 2026
            </motion.span>

            {/* العنوان: كل سطر بيطلع من ورا قناع */}
            <h1 className="mb-3 text-[clamp(2.2rem,10vw,3.6rem)] font-semibold leading-[1.05] tracking-tight md:mb-5 md:text-[clamp(3.2rem,5.5vw,5rem)] md:leading-[0.98]">
              <span className="block overflow-hidden py-[0.1em]">
                <motion.span variants={lineUp} className="block">
                  دفا بشياكة
                </motion.span>
              </span>
              <span className="block overflow-hidden py-[0.1em]">
                <motion.span
                  variants={lineUp}
                  className="block text-[#D7ED7C]"
                >
                  لكِ ولبنوتك.
                </motion.span>
              </span>
            </h1>

            <motion.p
              variants={fadeUp}
              className="mb-6 max-w-[340px] text-[14px] leading-relaxed text-white/70 md:mb-8 md:max-w-[440px] md:text-[16px]"
            >
              ليجن مبطن وشربات دفاية — خامات ناعمة ومقاسات مظبوطة.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="flex flex-wrap items-center gap-5"
            >
              {/* زرار رئيسي: نبضة هادية بتلفت النظر */}
              <motion.a
                href="#collections"
                whileTap={{ scale: 0.95 }}
                animate={{
                  boxShadow: [
                    "0 0 0 0 rgba(215,237,124,0.45)",
                    "0 0 0 14px rgba(215,237,124,0)",
                  ],
                }}
                transition={{
                  boxShadow: {
                    duration: 2.2,
                    repeat: Infinity,
                    ease: "easeOut",
                    delay: 1.6,
                  },
                }}
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[14px] font-bold text-[#1C1C19] transition-colors hover:bg-[#D7ED7C] md:px-7"
              >
                تسوقي الآن
                <ArrowLeft
                  size={16}
                  strokeWidth={2.4}
                  className="transition-transform duration-300 group-hover:-translate-x-1.5"
                />
              </motion.a>
              <a
                href="#best"
                className="border-b border-white/20 pb-1 text-[13px] font-medium text-white/70 transition-colors hover:border-white hover:text-white md:text-[14px]"
              >
                الأكثر مبيعاً
              </a>
            </motion.div>

            {/* Trust row */}
            <motion.div
              variants={stagger}
              className="mt-10 hidden items-center gap-6 text-[12px] text-white/50 md:flex"
            >
              {[
                { Icon: Truck, text: "شحن 5 أيام" },
                { Icon: Eye, text: "معاينة قبل الاستلام" },
                { Icon: RefreshCw, text: "استبدال في حالة الديفوه" },
              ].map(({ Icon, text }, i) => (
                <React.Fragment key={text}>
                  <motion.div
                    variants={fadeUp}
                    className="flex items-center gap-1.5"
                  >
                    <Icon size={13} strokeWidth={2} />
                    {text}
                  </motion.div>
                  {i < 2 && (
                    <span className="h-1 w-1 rounded-full bg-white/30" />
                  )}
                </React.Fragment>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Floating rating card: دخول ثم طفو هادي */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.9, ease }}
          className="absolute left-4 top-20 md:left-auto md:right-12 md:top-24"
        >
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="flex items-center gap-2 rounded-2xl bg-white/95 px-3 py-2 shadow-lg backdrop-blur md:px-4 md:py-2.5"
          >
            <Star
              size={12}
              fill="#1C1C19"
              className="text-[#1C1C19] md:h-[14px] md:w-[14px]"
            />
            <span className="text-[11px] font-bold text-[#1C1C19] md:text-[12px]">
              ٤.٩
            </span>
            <span className="text-[10px] text-[#5A5C5C] md:text-[11px]">
              · ٢٤٠ تقييم
            </span>
          </motion.div>
        </motion.div>

        {/* Floating cozy badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 1.1, ease }}
          className="absolute bottom-16 right-12 hidden md:block"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.8,
            }}
            className="flex items-center gap-3 rounded-2xl bg-[#D7ED7C] px-4 py-3 shadow-lg"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1C1C19]">
              <Snowflake
                size={16}
                className="text-[#D7ED7C]"
                strokeWidth={2.4}
              />
            </div>
            <div className="leading-tight">
              <div className="text-[11px] font-bold text-[#1C1C19]">
                دفا ٥ درجات
              </div>
              <div className="text-[10px] text-[#3F4C00]/70">
                مختبرة فعلياً
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Marquee: بتقف لما تحطي الماوس عليها */}
      <div className="relative overflow-hidden border-t border-white/10 bg-[#1C1C19] py-3">
        <div className="animate-marquee flex w-max whitespace-nowrap text-[11px] font-medium text-white/40">
          {[...Array(2)].map((_, k) => (
            <div key={k} className="flex shrink-0">
              {[
                "ليجن مبطن حريمي",
                "ليجن مبطن بناتي",
                "شربات دفاية",
                "أسعار خاصة لطلبات الجملة",
                "ضمان ضد عيوب الصناعة",
                "خامات ناعمة",
              ].map((t) => (
                <span key={t} className="px-4">
                  ✦ {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(50%); } /* RTL: الاتجاه بيتعكس */
        }
        .animate-marquee { animation: marquee 28s linear infinite; }
        .animate-marquee:hover { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) {
          .animate-marquee { animation: none; }
        }
      `}</style>
    </section>
  );
}

// ─── Page card ───
function PageCard({ page, index }) {
  return (
    <MotionLink
      to={page.to}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.985 }}
      transition={{
        opacity: { duration: 0.6, delay: index * 0.12, ease },
        y: { duration: 0.6, delay: index * 0.12, ease },
      }}
      className="group relative block aspect-[4/5] overflow-hidden rounded-[28px] bg-[#EBE8E3] shadow-[0_18px_40px_-24px_rgba(28,28,25,0.5)] transition-shadow duration-500 hover:shadow-[0_28px_50px_-22px_rgba(28,28,25,0.6)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A53656]"
    >
      <img
        src={page.img}
        alt={page.title}
        className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

      {/* لمعة بتعدّي على الكارت عند الهوفر */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-all duration-[900ms] ease-out group-hover:left-[130%] group-hover:opacity-100"
      />

      <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#1C1C19] backdrop-blur">
        {page.tag}
      </span>

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white">
        <div className="transition-transform duration-500 ease-out group-hover:-translate-y-1">
          <h3 className="text-xl font-semibold leading-tight">{page.title}</h3>
          <p className="mt-1 text-[13px] text-white/80">{page.desc}</p>
          <p className="mt-3 text-[13px]">
            يبدأ من <span className="text-base font-bold">{page.price}</span>{" "}
            ج.م
          </p>
        </div>
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#1C1C19] transition-all duration-300 group-hover:rotate-[-8deg] group-hover:scale-110 group-hover:bg-[#A53656] group-hover:text-white">
          <ArrowUpLeft
            size={18}
            strokeWidth={2.2}
            className="transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
          />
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

        <ScrollProgress />

        <main>
          <Hero />

          <section
            id="collections"
            className="mx-auto max-w-[1200px] scroll-mt-4 px-6 py-16 md:py-20"
          >
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              className="mb-8 flex items-end justify-between gap-4"
            >
              <div>
                <h2 className="text-[clamp(1.6rem,3.5vw,2.4rem)] font-medium tracking-tight">
                  <span className="block overflow-hidden py-[0.1em]">
                    <motion.span variants={lineUp} className="block">
                      اختاري القسم
                    </motion.span>
                  </span>
                </h2>
                {/* خط ذهبي بيترسم تحت العنوان */}
                <motion.span
                  aria-hidden
                  variants={{
                    hidden: { scaleX: 0 },
                    show: { scaleX: 1, transition: { duration: 0.8, ease } },
                  }}
                  style={{ transformOrigin: "100% 50%" }}
                  className="mt-2 block h-[3px] w-14 rounded-full bg-[#A53656]"
                />
              </div>
              <motion.p
                variants={fadeUp}
                className="hidden max-w-[300px] text-[14px] font-light text-[#5A5C5C] sm:block"
              >
                كل قسم له صفحته بكل الألوان والمقاسات.
              </motion.p>
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
              {pages.map((p, i) => (
                <PageCard key={p.to} page={p} index={i} />
              ))}
            </div>
          </section>

          <BestSellers />
        </main>
      </div>
    </MotionConfig>
  );
}
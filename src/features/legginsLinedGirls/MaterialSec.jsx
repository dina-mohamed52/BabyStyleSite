// src/features/legginsGirlsFur/MaterialSec.jsx
import { useState, useEffect, useCallback } from "react";

/* ── أيقونات ── */
const CheckIcon = () => (
  <svg className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
    <path
      fillRule="evenodd"
      d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
      clipRule="evenodd"
    />
  </svg>
);

const ZoomIcon = () => (
  <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
    <path d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z" />
  </svg>
);

const Chevron = ({ flip }) => (
  <svg
    className={`h-5 w-5 ${flip ? "rotate-180" : ""}`}
    viewBox="0 0 20 20"
    fill="currentColor"
    aria-hidden
  >
    <path
      fillRule="evenodd"
      d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
      clipRule="evenodd"
    />
  </svg>
);

const BADGES = ["فرو طبيعي", "قطن مرن", "خياطة دقيقة"];

const TRUST = [
  { icon: "🛡️", label: "خامات مختبرة وآمنة" },
  { icon: "🌡️", label: "دفء مضاعف للشتا" },
  { icon: "♻️", label: "بتتحمل الغسيل المتكرر" },
  { icon: "✨", label: "تشطيب فاخر" },
];

export default function MaterialSec({
  material,
  fallbackTitle = "نعومة تحسّيها من أول لمسة",
  fallbackSubtitle = "خامات مختارة بعناية — دفء وأناقة في قطعة واحدة.",
}) {
  const [lightbox, setLightbox] = useState(null);

  const images = material?.images ?? [];
  const total = images.length;

  const step = useCallback(
    (dir) => setLightbox((i) => (i === null ? i : (i + dir + total) % total)),
    [total]
  );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowLeft") step(1);
      if (e.key === "ArrowRight") step(-1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [lightbox, step]);

  if (!material) return null;

  const {
    title = fallbackTitle,
    subtitle = fallbackSubtitle,
    features = [],
  } = material;

  const heroImage = images[0];
  const galleryImages = images.slice(1, 4);
  const [lead, ...rest] = features;

  return (
    <section
      dir="rtl"
      className="relative bg-[#FAF7F2] text-[#2B1A3F]"
      aria-labelledby="material-title"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-20 md:py-28">
        {/* ═══════════ Head ═══════════ */}
        <header className="max-w-[640px] mx-auto text-center mb-12 md:mb-16">
          <div
            className="mx-auto mb-6 h-px w-16 bg-gradient-to-l from-transparent via-[#C99A3B] to-transparent"
            aria-hidden
          />
          <h2
            id="material-title"
            className="text-[28px] md:text-[48px] font-black leading-[1.25] md:leading-[1.15] tracking-tight text-balance"
          >
            {title}
          </h2>
          <p className="mt-4 text-[15px] md:text-lg leading-8 text-[#6B5B7A]">
            {subtitle}
          </p>
        </header>

        {/* ═══════════ Hero ═══════════ */}
        {heroImage && (
          <button
            type="button"
            onClick={() => setLightbox(0)}
            aria-label="تكبير الصورة"
            className="group relative block w-full overflow-hidden rounded-[20px] md:rounded-[28px]
              aspect-[4/3] md:aspect-[16/9] lg:aspect-[21/9] bg-[#EDE6DA]
              shadow-[0_30px_60px_-30px_rgba(43,26,63,0.45)]
              focus:outline-none focus-visible:ring-4 focus-visible:ring-[#C99A3B]/60"
          >
            <img
              src={heroImage.src}
              alt={heroImage.alt || ""}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2B1A3F]/80 via-[#2B1A3F]/10 to-transparent" />

            {/* Badges */}
            <div className="absolute top-4 right-4 md:top-6 md:right-6 flex flex-wrap gap-2 max-w-[75%]">
              {BADGES.map((b) => (
                <span
                  key={b}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5
                    bg-white/85 backdrop-blur-md text-[#2B1A3F]
                    text-[11px] md:text-xs font-bold"
                >
                  <span className="text-[#B8862A]">
                    <CheckIcon />
                  </span>
                  {b}
                </span>
              ))}
            </div>

            {/* Caption */}
            {heroImage.caption && (
              <div className="absolute inset-x-0 bottom-0 p-5 md:p-9 text-right">
                <p className="text-white text-lg md:text-3xl font-extrabold leading-snug">
                  {heroImage.caption}
                </p>
                <p className="mt-1 text-white/70 text-xs md:text-sm font-semibold">
                  اضغطي للتكبير
                </p>
              </div>
            )}

            <span
              className="absolute top-4 left-4 md:top-6 md:left-6 grid h-10 w-10 place-items-center
                rounded-full bg-white/85 backdrop-blur-md text-[#2B1A3F]
                opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300"
              aria-hidden
            >
              <ZoomIcon />
            </span>
          </button>
        )}

        {/* ═══════════ Features + Gallery ═══════════ */}
        <div className="mt-8 md:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* ── المميزات ── */}
          <div className="lg:col-span-8">
            {lead && (
              <div className="relative overflow-hidden rounded-[20px] bg-[#2B1A3F] text-white p-7 md:p-10">
                <div
                  className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full bg-[#C99A3B]/25 blur-3xl"
                  aria-hidden
                />
                <div className="relative flex items-start gap-5">
                  <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#FBD68B] text-2xl">
                    {lead.emoji}
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-extrabold leading-snug">
                      {lead.title}
                    </h3>
                    <p className="mt-2 text-sm md:text-base leading-7 text-white/75 max-w-[52ch]">
                      {lead.desc}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {rest.length > 0 && (
              <ul className="mt-2 grid grid-cols-1 md:grid-cols-2 md:gap-x-10">
                {rest.map((f, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-4 border-b border-[#2B1A3F]/10 py-6"
                  >
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#F3EADA] text-xl">
                      {f.emoji}
                    </div>
                    <div>
                      <h3 className="text-base md:text-lg font-extrabold leading-snug">
                        {f.title}
                      </h3>
                      <p className="mt-1.5 text-[13.5px] md:text-sm leading-7 text-[#6B5B7A]">
                        {f.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* ── صور الماتريال (1/3) ── */}
          {galleryImages.length > 0 && (
            <div className="lg:col-span-4 flex flex-col gap-4">
              {galleryImages.map((img, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setLightbox(i + 1)}
                  aria-label={`تكبير: ${img.alt || img.caption || ""}`}
                  className="group relative w-full overflow-hidden rounded-[18px]
                    aspect-square bg-[#EDE6DA]
                    border-[2.5px] border-[#2B1A3F]
                    shadow-[6px_6px_0_#FBD68B]
                    hover:shadow-[8px_8px_0_#E8B85C]
                    hover:-translate-x-0.5 hover:-translate-y-0.5
                    transition-all duration-300
                    focus:outline-none focus-visible:ring-4 focus-visible:ring-[#C99A3B]/60"
                >
                  <img
                    src={img.src}
                    alt={img.alt || ""}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2B1A3F]/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {img.caption && (
                    <div className="absolute inset-x-0 bottom-0 p-3 translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                      <p className="inline-block px-3 py-1.5 rounded-full bg-[#FBD68B] text-[#2B1A3F] text-[11px] md:text-xs font-extrabold border-2 border-[#2B1A3F]">
                        {img.caption}
                      </p>
                    </div>
                  )}

                  <span
                    className="absolute top-3 left-3 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-[#2B1A3F] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    aria-hidden
                  >
                    <ZoomIcon />
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ═══════════ Trust Bar ═══════════ */}
        <ul className="mt-14 md:mt-20 grid grid-cols-2 md:grid-cols-4 rounded-[20px] border-2 border-[#2B1A3F]/10 bg-white overflow-hidden">
          {TRUST.map((item, i) => (
            <li
              key={item.label}
              className={`flex flex-col md:flex-row items-center justify-center gap-2 md:gap-3 px-4 py-5 text-center
                border-[#2B1A3F]/10
                ${i % 2 === 0 && i !== TRUST.length - 1 ? "border-l" : ""}
                ${i < 2 ? "border-b md:border-b-0" : ""}
                ${i > 0 ? "md:border-l" : ""}`}
            >
              <span className="text-xl" aria-hidden>
                {item.icon}
              </span>
              <span className="text-[12.5px] md:text-sm font-bold">
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* ═══════════ Lightbox ═══════════ */}
      {lightbox !== null && images[lightbox] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="عرض الصورة"
          className="fixed inset-0 z-[100] grid place-items-center bg-[#1A0F27]/95 backdrop-blur-sm p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            aria-label="إغلاق"
            className="absolute top-4 left-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white text-xl hover:bg-white/20 transition-colors z-10"
          >
            ✕
          </button>

          {total > 1 && (
            <>
              <button
                type="button"
                aria-label="السابقة"
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
                className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors z-10"
              >
                <Chevron />
              </button>
              <button
                type="button"
                aria-label="التالية"
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
                className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors z-10"
              >
                <Chevron flip />
              </button>
            </>
          )}

          <figure
            className="flex max-h-[88vh] max-w-[92vw] flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={images[lightbox].src}
              alt={images[lightbox].alt || ""}
              className="max-h-[78vh] max-w-full rounded-2xl object-contain shadow-2xl"
            />
            <figcaption className="mt-4 text-center text-sm text-white/80 font-semibold">
              {images[lightbox].caption}
              {total > 1 && (
                <span className="mr-3 text-white/40 tabular-nums">
                  {lightbox + 1} / {total}
                </span>
              )}
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
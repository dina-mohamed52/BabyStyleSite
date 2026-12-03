// src/features/legginsGirlsFur/RealLifeLL.jsx
import { useState, useRef } from "react";

const ChevronIcon = ({ dir = "left" }) => (
  <svg
    className="h-5 w-5 text-[#2B1A3F]"
    viewBox="0 0 20 20"
    fill="currentColor"
    style={{ transform: dir === "right" ? "rotate(180deg)" : "none" }}
  >
    <path
      fillRule="evenodd"
      d="M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z"
      clipRule="evenodd"
    />
  </svg>
);

export default function RealLifeLL({
  images = [],
  video = null,
  title = "على الطبيعة",
  subtitle = "شوفي الشكل الحقيقي قبل ما تطلبي 🎀",
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightbox, setLightbox] = useState(null);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);
  const scrollRef = useRef(null);

  if (!images.length && !video) return null;

  const active = images[activeIndex];

  const next = () => setActiveIndex((i) => (i + 1) % images.length);
  const prev = () =>
    setActiveIndex((i) => (i - 1 + images.length) % images.length);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section
      dir="rtl"
      className="relative max-w-[1140px] mx-auto px-4 py-16 md:py-24"
    >
      {/* ═══════ Head ═══════ */}
      <div className="text-center max-w-[660px] mx-auto mb-10 md:mb-14">
        <span className="inline-flex items-center gap-1.5 px-5 py-2 mb-4 rounded-full bg-white border-2 border-[#2B1A3F] text-[13px] font-extrabold text-[#2B1A3F]">
          📸 {title}
        </span>
        <h2 className="text-3xl md:text-5xl font-black leading-tight mb-3 text-[#2B1A3F]">
          شوفيها{" "}
          <span className="bg-gradient-to-l from-[#2B1A3F] to-[#E8B85C] bg-clip-text text-transparent">
            على الطبيعة
          </span>
        </h2>
        <p className="text-[#6B5B7A] text-sm md:text-base">{subtitle}</p>
      </div>

      {/* ═══════ Video Hero ═══════ */}
      {video && (
        <div
          className="relative w-full rounded-3xl overflow-hidden
            border-[2.5px] border-[#2B1A3F]
            shadow-[8px_8px_0_#FBD68B]
            bg-[#2B1A3F] group"
        >
          <video
            ref={videoRef}
            src={video.src}
            poster={video.poster}
            autoPlay
            muted
            loop
            playsInline
            className="w-full aspect-[9/16] sm:aspect-[16/10] md:aspect-[16/9] object-cover"
          />

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#2B1A3F]/70 via-transparent to-[#2B1A3F]/20 pointer-events-none" />

          {/* Mute toggle */}
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "تشغيل الصوت" : "كتم الصوت"}
            className="absolute top-4 left-4 w-11 h-11 grid place-items-center
              rounded-full bg-white/95 border-2 border-[#2B1A3F]
              hover:bg-[#FBD68B] transition-colors shadow-md z-10"
          >
            {isMuted ? (
              <svg className="h-5 w-5 text-[#2B1A3F]" viewBox="0 0 20 20" fill="currentColor">
                <path d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM12.293 7.293a1 1 0 011.414 0L15 8.586l1.293-1.293a1 1 0 111.414 1.414L16.414 10l1.293 1.293a1 1 0 01-1.414 1.414L15 11.414l-1.293 1.293a1 1 0 01-1.414-1.414L13.586 10l-1.293-1.293a1 1 0 010-1.414z" />
              </svg>
            ) : (
              <svg className="h-5 w-5 text-[#2B1A3F]" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10 3.75a.75.75 0 00-1.264-.546L4.703 7H3.167a.75.75 0 00-.7.48A6.985 6.985 0 002 10c0 .887.165 1.737.468 2.52.111.29.39.48.7.48h1.535l4.033 3.796A.75.75 0 0010 16.25V3.75zM15.95 5.05a.75.75 0 00-1.06 1.061 5.5 5.5 0 010 7.778.75.75 0 001.06 1.06 7 7 0 000-9.899z" />
                <path d="M13.829 7.172a.75.75 0 00-1.061 1.06 2.5 2.5 0 010 3.536.75.75 0 001.06 1.06 4 4 0 000-5.656z" />
              </svg>
            )}
          </button>

          {/* Badge */}
          <div className="absolute bottom-4 right-4 flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#FBD68B] border-2 border-[#2B1A3F] shadow-lg">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-[12px] font-extrabold text-[#2B1A3F]">
              فيديو حقيقي
            </span>
          </div>
        </div>
      )}

      {/* ═══════ Images Section ═══════ */}
      {images.length > 0 && (
        <div className="mt-8 md:mt-10">
          {/* شريط الصور الأفقي */}
          <div
            ref={scrollRef}
            className="flex gap-3 md:gap-4 overflow-x-auto pb-3 snap-x snap-mandatory
              scrollbar-thin scrollbar-thumb-[#FBD68B] scrollbar-track-transparent"
          >
            {images.map((img, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setLightbox(i)}
                className="relative shrink-0 w-[75%] sm:w-[45%] md:w-[32%] snap-start
                  aspect-[4/5] rounded-2xl overflow-hidden
                  border-[2.5px] border-[#2B1A3F]
                  shadow-[5px_5px_0_#FBD68B]
                  hover:-translate-x-0.5 hover:-translate-y-0.5
                  hover:shadow-[7px_7px_0_#E8B85C]
                  transition-all duration-300 group"
              >
                <img
                  src={img.src}
                  alt={img.alt || ""}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Overlay + caption */}
                {img.caption && (
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2B1A3F]/90 via-[#2B1A3F]/40 to-transparent p-3 pt-10">
                    <p className="text-white text-xs md:text-sm font-extrabold text-right">
                      {img.caption}
                    </p>
                  </div>
                )}

                {/* Zoom icon */}
                <span className="absolute top-3 left-3 w-8 h-8 grid place-items-center rounded-full bg-white/95 border-2 border-[#2B1A3F] opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg className="h-4 w-4 text-[#2B1A3F]" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z" />
                  </svg>
                </span>
              </button>
            ))}
          </div>

          {/* Hint */}
          <p className="text-center text-xs text-[#6B5B7A]/70 font-bold mt-3">
            ← اسحبي لمشاهدة المزيد →
          </p>
        </div>
      )}

      {/* ═══════ Lightbox ═══════ */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[100] bg-[#2B1A3F]/97 grid place-items-center p-4"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            aria-label="إغلاق"
            className="absolute top-4 left-4 w-11 h-11 grid place-items-center rounded-full bg-[#FBD68B] border-2 border-white text-[#2B1A3F] text-2xl font-black hover:bg-white transition-colors z-10"
          >
            ✕
          </button>

          <div
            className="relative max-w-[90vw] max-h-[85vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={images[lightbox]?.src}
              alt={images[lightbox]?.alt || ""}
              className="max-w-full max-h-[75vh] rounded-2xl border-4 border-[#FBD68B] shadow-2xl"
            />
            {images[lightbox]?.caption && (
              <p className="mt-3 px-4 py-2 rounded-full bg-[#FBD68B] text-[#2B1A3F] text-sm font-extrabold">
                {images[lightbox].caption}
              </p>
            )}
          </div>

          {/* Arrows */}
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightbox((lb) => (lb - 1 + images.length) % images.length);
                }}
                aria-label="السابق"
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 grid place-items-center rounded-full bg-[#FBD68B] border-2 border-[#2B1A3F] hover:bg-white transition-colors z-10"
              >
                <ChevronIcon dir="left" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightbox((lb) => (lb + 1) % images.length);
                }}
                aria-label="التالي"
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 grid place-items-center rounded-full bg-[#FBD68B] border-2 border-[#2B1A3F] hover:bg-white transition-colors z-10"
              >
                <ChevronIcon dir="right" />
              </button>
            </>
          )}

          {/* Counter */}
          <div className="absolute top-4 right-4 px-4 py-2 rounded-full bg-[#FBD68B] border-2 border-[#2B1A3F] text-[#2B1A3F] text-sm font-extrabold">
            {lightbox + 1} / {images.length}
          </div>
        </div>
      )}
    </section>
  );
}
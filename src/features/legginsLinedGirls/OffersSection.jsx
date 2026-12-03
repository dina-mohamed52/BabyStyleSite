// src/features/legginsGirlsFur/OffersSection.jsx
import OfferCard from "./OffersCard";
import { offersData } from "./offersDataLL";

const themeStyles = {
  kids: {
    header: "from-[#2B1A3F] via-[#3D2759] to-[#2B1A3F]",
    blob1: "bg-[#FBD68B]/30",
    blob2: "bg-[#FBD68B]/20",
    accent: "text-[#FBD68B]/90",
    iconBg: "bg-[#FBD68B]/15 border-[#FBD68B]/30 text-[#FBD68B]",
    dot: "bg-[#FBD68B]",
  },
  women: {
    header: "from-[#2B1A3F] via-[#4A2E6B] to-[#2B1A3F]",
    blob1: "bg-[#FBD68B]/40",
    blob2: "bg-[#FBD68B]/25",
    accent: "text-[#FBD68B]",
    iconBg: "bg-[#FBD68B]/20 border-[#FBD68B]/40 text-[#FBD68B]",
    dot: "bg-[#FBD68B]",
  },
};

export default function OffersSection({
  sectionKey = "kids",
  setSelectedOffer,
  scrollToOrderCollection,
}) {
  const section = offersData[sectionKey];
  if (!section) return null;

  const t = themeStyles[sectionKey] ?? themeStyles.kids;

  /* ✅ ابعت الـ offer كامل مع items */
  const handleSelect = (offer) => {
    setSelectedOffer?.({
      ...offer,                    // ✅ كل حاجة: id, name, price, tag, items
      category: sectionKey,
    });
    setTimeout(() => scrollToOrderCollection?.(), 100);
  };

  return (
    <section className="max-w-3xl mx-auto px-4 py-12 md:py-16" dir="rtl">
      {/* Header Card */}
      <div
        className={`relative overflow-hidden rounded-3xl bg-gradient-to-l ${t.header}
          px-6 py-8 md:py-10 text-center text-white shadow-[0_20px_50px_-20px_rgba(43,26,63,0.55)]
          mb-8`}
      >
        <div className={`absolute -top-16 -right-16 h-40 w-40 rounded-full ${t.blob1} blur-3xl`} />
        <div className={`absolute -bottom-16 -left-16 h-40 w-40 rounded-full ${t.blob2} blur-3xl`} />

        <div className={`relative inline-flex items-center justify-center h-14 w-14 rounded-2xl backdrop-blur-sm border ${t.iconBg} text-3xl mb-3 shadow-inner`}>
          {section.icon}
        </div>

        <h2 className="relative text-2xl md:text-3xl font-black tracking-tight text-white">
          {section.title}
        </h2>
        <p className={`relative mt-1.5 text-sm md:text-base ${t.accent}`}>
          {section.subtitle}
        </p>

        <div className="relative mt-4 flex items-center justify-center gap-1.5">
          <span className={`h-1.5 w-1.5 rounded-full ${t.dot}`} />
          <span className="h-1.5 w-6 rounded-full bg-[#FBD68B]/50" />
          <span className={`h-1.5 w-1.5 rounded-full ${t.dot}`} />
        </div>
      </div>

      {/* Offers Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4">
        {section.offers.map((offer) => (
          <OfferCard
            key={offer.id}
            offer={offer}
            theme={sectionKey}
            onSelect={handleSelect}
          />
        ))}
      </div>

      <div className="mt-8 flex items-center justify-center gap-2 text-xs text-[#2B1A3F]/50">
        <span className="h-px w-8 bg-[#FBD68B]" />
        <span>الأسعار بالجنيه المصري • العروض سارية حتى نفاد الكمية</span>
        <span className="h-px w-8 bg-[#FBD68B]" />
      </div>
    </section>
  );
}
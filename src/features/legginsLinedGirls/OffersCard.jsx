// src/features/legginsGirlsFur/OfferCard.jsx

const themeStyles = {
  kids: {
    card: "border-[#2B1A3F]/10 hover:border-[#2B1A3F]/30",
    bg: "bg-gradient-to-b from-white to-[#FBD68B]/10",
    glow: "hover:shadow-[0_18px_40px_-15px_rgba(43,26,63,0.30)]",
    badge: "bg-[#2B1A3F] text-[#FBD68B] shadow-[#2B1A3F]/30",
    price: "text-[#2B1A3F]",
    currency: "text-[#2B1A3F]/60",
    divider: "via-[#FBD68B]",
    ring: "group-hover:ring-[#FBD68B]/50",
    glowBlob: "bg-[#FBD68B]",
  },
  women: {
    card: "border-[#2B1A3F]/15 hover:border-[#2B1A3F]/40",
    bg: "bg-gradient-to-b from-white to-[#2B1A3F]/[0.04]",
    glow: "hover:shadow-[0_18px_40px_-15px_rgba(43,26,63,0.40)]",
    badge: "bg-[#FBD68B] text-[#2B1A3F] shadow-[#FBD68B]/50",
    price: "text-[#2B1A3F]",
    currency: "text-[#2B1A3F]/60",
    divider: "via-[#2B1A3F]/20",
    ring: "group-hover:ring-[#FBD68B]/60",
    glowBlob: "bg-[#FBD68B]",
  },
};

export default function OfferCard({ offer, theme, onSelect }) {   // ✅ زوّد onSelect
  const t = themeStyles[theme] ?? themeStyles.kids;

  return (
    <button                                                       // ✅ div → button
      type="button"
      onClick={() => onSelect?.(offer)}                           // ✅ onClick
      className={`group relative overflow-hidden rounded-2xl border ${t.card} ${t.bg}
        p-4 pt-6 transition-all duration-300 ease-out
        hover:-translate-y-1.5 ${t.glow}
        ring-1 ring-transparent ${t.ring}
        flex flex-col items-center gap-3
        text-right w-full cursor-pointer`}                        // ✅ cursor + w-full
    >
      {/* Badge */}
      {offer.tag && (
        <span
          className={`absolute top-0 right-0 ${t.badge} text-[10px]
            font-bold px-3 py-1 rounded-bl-xl shadow-md tracking-wide`}
        >
          {offer.tag}
        </span>
      )}

      {/* Decorative glow */}
      <div
        className={`pointer-events-none absolute -top-10 -left-10 h-24 w-24 rounded-full
          blur-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-500 ${t.glowBlob}`}
      />

      {/* Name */}
      <p className="relative text-sm md:text-[15px] font-bold text-[#2B1A3F] text-center leading-snug min-h-[2.5rem] flex items-center">
        {offer.name}
      </p>

      {/* Divider */}
      <span className={`h-px w-10 bg-gradient-to-r from-transparent ${t.divider} to-transparent`} />

      {/* Price */}
      <div className="flex items-baseline gap-1">
        <span className={`text-3xl md:text-[34px] font-black tracking-tight ${t.price} leading-none`}>
          {offer.price}
        </span>
        <span className={`text-sm font-bold ${t.currency} mb-0.5`}>ج</span>
      </div>

      {/* ✅ CTA hint */}
      <span className="text-[11px] font-bold text-[#2B1A3F]/50 group-hover:text-[#2B1A3F] transition-colors">
        اختاري العرض ←
      </span>
    </button>
  );
}
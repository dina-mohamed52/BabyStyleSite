// src/features/legginsGirlsFur/OrderCollection.jsx
import { useState, useMemo, useEffect } from "react";
import { toast } from "react-toastify";
import { winterLined } from "../../data/WinterLined";
import { useCart } from "../cart/CartContext";
import { useCartActions } from "../cart/AddAndBuyTOCart";
import { getProductsByType, TYPE_LABELS } from "./offersDataLL";

const getProductImage = (product) =>
  product?.productColors?.[0]?.img || product?.image || "";

/* ─────────── Icons ─────────── */
const ChevronIcon = ({ open }) => (
  <svg
    className={`h-4 w-4 text-[#2B1A3F]/60 transition-transform duration-200 ${
      open ? "rotate-180" : ""
    }`}
    viewBox="0 0 20 20"
    fill="currentColor"
  >
    <path
      fillRule="evenodd"
      d="M5.23 7.21a.75.75 0 011.06.02L10 11.06l3.71-3.83a.75.75 0 111.08 1.04l-4.25 4.39a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z"
      clipRule="evenodd"
    />
  </svg>
);

const CheckIcon = () => (
  <svg className="h-4 w-4 text-[#2B1A3F]" viewBox="0 0 20 20" fill="currentColor">
    <path
      fillRule="evenodd"
      d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
      clipRule="evenodd"
    />
  </svg>
);

/* ─────────── Thumb ─────────── */
function Thumb({ src, alt, className = "" }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);

  if (!src || failed) {
    return (
      <span
        className={`grid place-items-center rounded-lg bg-[#FDF3DA] text-lg shrink-0 ${className}`}
      >
        🧥
      </span>
    );
  }

  return (
    <img
      className={`rounded-lg border-2 border-[#2B1A3F] object-cover object-top bg-white shrink-0 ${className}`}
      src={src}
      alt={alt || ""}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

/* ─────────── Dropdown ─────────── */
function Dropdown({
  open,
  onToggle,
  options,
  value,
  onSelect,
  placeholder,
  disabled,
  showThumb,
}) {
  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => !disabled && onToggle()}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`w-full flex items-center justify-between gap-2.5 min-h-[52px]
          px-3 py-2 rounded-xl border-2 font-bold text-[13px] text-right
          transition-all duration-200
          ${
            disabled
              ? "bg-[#F7F5F2] text-[#B8B0B5] border-dashed border-[#2B1A3F]/20 cursor-not-allowed"
              : `bg-white text-[#2B1A3F] border-[#2B1A3F] cursor-pointer
                 hover:bg-[#FDF3DA]
                 ${open ? "shadow-[3px_3px_0_#FBD68B] -translate-x-px -translate-y-px" : ""}`
          }`}
      >
        <ChevronIcon open={open} />
        <span className="flex items-center gap-2 flex-1 justify-start overflow-hidden">
          {showThumb && value && (
            <Thumb src={value.img} alt={value.label} className="w-12 h-12" />
          )}
          <span
            className={`truncate ${
              value ? "text-[#2B1A3F]" : "text-[#B8B0B5] font-semibold"
            }`}
          >
            {value?.label || placeholder}
          </span>
        </span>
      </button>

      {open && !disabled && (
        <div
          className="absolute top-[calc(100%+6px)] right-0 left-0 z-40
            bg-white border-2 border-[#2B1A3F] rounded-xl
            shadow-[6px_6px_0_rgba(43,26,63,0.22)]
            max-h-[340px] overflow-y-auto p-1.5"
          role="listbox"
        >
          {options.length === 0 ? (
            <div className="p-5 text-center text-[#6B5B7A] text-xs">
              لا توجد خيارات
            </div>
          ) : (
            options.map((opt) => {
              const selected = value?.label === opt.label;
              const isSoldOut = !!opt.soldOut;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="option"
                  disabled={isSoldOut}
                  onClick={() => !isSoldOut && onSelect(opt)}
                  className={`w-full flex items-center justify-between gap-2.5
                    px-2.5 py-2 rounded-lg text-[13.5px] font-bold text-right
                    transition-colors
                    ${
                      isSoldOut
                        ? "opacity-60 cursor-not-allowed bg-[#FAF6F6]"
                        : "cursor-pointer hover:bg-[#FDF3DA]"
                    }
                    ${selected ? "bg-[#FDF3DA]" : ""}
                  `}
                >
                  <span className="flex items-center gap-2.5 flex-1 overflow-hidden">
                    {showThumb && (
                      <Thumb src={opt.img} alt={opt.label} className="w-12 h-12" />
                    )}
                    <span
                      className={`flex-1 truncate ${
                        isSoldOut
                          ? "line-through decoration-[#C62828] decoration-2 text-[#9A8F96]"
                          : "text-[#2B1A3F]"
                      }`}
                    >
                      {opt.label}
                    </span>
                    {isSoldOut ? (
                      <span className="shrink-0 text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-[#FFD6D6] text-[#C62828] border-2 border-[#C62828]">
                        نفدت
                      </span>
                    ) : (
                      opt.length && (
                        <span className="shrink-0 text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-[#FBD68B] text-[#2B1A3F] border-2 border-[#2B1A3F]">
                          {opt.length} سم
                        </span>
                      )
                    )}
                  </span>
                  {selected && <CheckIcon />}
                </button>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}

/* ─────────── OrderCollection ─────────── */
export default function OrderCollection({
  selectedOffer,
  scrollToOffers,
  categoryKey = "leggins-women-fur",
}) {
  const { addToCart } = useCart();
  const [pieces, setPieces] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState({});
  const [openDropdown, setOpenDropdown] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  /* ✅ نبني القطع من selectedOffer.items */
  useEffect(() => {
    if (!selectedOffer?.items) {
      setPieces([]);
      return;
    }
    setPieces(
      selectedOffer.items.map((item, i) => ({
        uid: `${i + 1}-${item.type}`,
        index: i + 1,
        type: item.type,
        productId: "",
        color: "",
        length: "",
      }))
    );
    setSelectedSizes({});
  }, [selectedOffer]);

  /* ✅ المنتجات المتاحة لكل قطعة حسب نوعها */
  const productsByPiece = useMemo(() => {
    const map = {};
    pieces.forEach((p) => {
      map[p.uid] = getProductsByType(winterLined, categoryKey, p.type);
    });
    return map;
  }, [pieces, categoryKey]);

  /* ─── helpers ─── */
  const getProduct = (piece) =>
    (productsByPiece[piece.uid] || []).find((p) => p.id === piece.productId);

  const getColors = (piece) => getProduct(piece)?.productColors || [];

  const getSizes = (piece) => {
    const product = getProduct(piece);
    if (!product) return [];
    if (piece.color) {
      const colorObj = product.productColors?.find(
        (c) => c.color === piece.color
      );
      if (colorObj?.sizes?.length) return colorObj.sizes;
    }
    return product.sizes || [];
  };

  const handleChange = (uid, field, value) => {
    setPieces((prev) =>
      prev.map((pc) => {
        if (pc.uid !== uid) return pc;
        if (field === "productId") {
          return { ...pc, productId: value, color: "", length: "" };
        }
        if (field === "color") {
          return { ...pc, color: value, length: "" };
        }
        return { ...pc, [field]: value };
      })
    );
    if (field === "productId" || field === "color") {
      setSelectedSizes((prev) => {
        const next = { ...prev };
        delete next[uid];
        return next;
      });
    }
    setOpenDropdown(null);
  };

  const handleSize = (uid, size, length) => {
    setSelectedSizes((prev) => ({ ...prev, [uid]: size }));
    setPieces((prev) =>
      prev.map((pc) =>
        pc.uid === uid ? { ...pc, length: length || "" } : pc
      )
    );
    setOpenDropdown(null);
  };

  /* ─── completion ─── */
  const completedPieces = useMemo(() => {
    const obj = {};
    pieces.forEach((p) => {
      obj[p.uid] = !!(p.productId && p.color && selectedSizes[p.uid]);
    });
    return obj;
  }, [pieces, selectedSizes]);

  const completedCount = Object.values(completedPieces).filter(Boolean).length;
  const progress = pieces.length ? (completedCount / pieces.length) * 100 : 0;
  const isFormValid = pieces.length > 0 && completedCount === pieces.length;

  /* ─── السعر النهائي ─── */
  const finalPrice = useMemo(() => {
    if (!selectedOffer) return 0;
    return selectedOffer.price || selectedOffer.prices?.single || 0;
  }, [selectedOffer]);

  /* ─── cart item ─── */
  const prepareCartItem = () => {
    const orderWithDetails = pieces.map((piece) => {
      const product = getProduct(piece);
      const colorObj = product?.productColors?.find(
        (c) => c.color === piece.color
      );
      return {
        id: piece.uid,
        type: piece.type,
        name: product?.name,
        color: piece.color,
        size: selectedSizes[piece.uid],
        length: piece.length,
        image: colorObj?.img || product?.productColors?.[0]?.img || "",
      };
    });

    const mainImage = orderWithDetails.find((p) => p.image)?.image || "";

    return {
      id: `oc-${selectedOffer?.id}-${Date.now()}`,
      name: selectedOffer?.name,
      price: finalPrice,
      quantity: 1,
      isOffer: true,
      offerDetails: {
        totalPieces: pieces.length,
        pieces: orderWithDetails,
        type: "mixed-offer",
        category: categoryKey,
      },
      image: mainImage,
    };
  };

  /* ─── cart actions ─── */
  const { handleAddOnly: originalAddOnly, handleBuyNow: originalBuyNow } =
    useCartActions({ prepareCartItem, isFormValid });

  const handleAddOnly = () => {
    if (!isFormValid) {
      toast.error("⚠️ يرجى إكمال جميع البيانات أولاً", {
        position: "bottom-center",
        autoClose: 3000,
      });
      return;
    }
    try {
      originalAddOnly?.();
      toast.success(`✅ تم إضافة ${selectedOffer?.name} إلى السلة! 🛒`, {
        position: "bottom-center",
        autoClose: 3000,
      });
    } catch (err) {
      console.error(err);
      toast.error("❌ حصل خطأ أثناء الإضافة", { position: "bottom-center" });
    }
  };

  const handleBuyNow = () => {
    if (!isFormValid) {
      toast.error("⚠️ يرجى إكمال جميع البيانات أولاً", {
        position: "bottom-center",
        autoClose: 3000,
      });
      return;
    }
    try {
      originalBuyNow?.();
      toast.success("🎉 جاري تحويلك لإتمام الطلب...", {
        position: "bottom-center",
        autoClose: 1500,
      });
    } catch (err) {
      console.error(err);
      toast.error("❌ حصل خطأ", { position: "bottom-center" });
    }
  };

  /* ─── empty state ─── */
  if (!selectedOffer || pieces.length === 0) {
    return (
      <section className="max-w-[1140px] mx-auto px-4 py-20 md:py-24" dir="rtl">
        <div className="max-w-[400px] mx-auto p-10 text-center bg-white border-[2.5px] border-dashed border-[#FBD68B] rounded-3xl shadow-[0_20px_40px_-20px_rgba(43,26,63,0.25)]">
          <div className="w-20 h-20 mx-auto mb-4 grid place-items-center text-4xl bg-[#FDF3DA] rounded-full border-2 border-[#2B1A3F]">
            🎁
          </div>
          <h3 className="text-2xl font-black text-[#2B1A3F] mb-1.5">
            اختاري عرضك الأول
          </h3>
          <p className="text-[#6B5B7A] text-sm mb-5">
            برجاء اختيار عرض مناسب من الأعلى
          </p>
          <button
            onClick={scrollToOffers}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full
              bg-[#2B1A3F] text-[#FBD68B] font-extrabold text-sm
              border-2 border-[#2B1A3F]
              shadow-[5px_5px_0_#FBD68B]
              hover:-translate-x-0.5 hover:-translate-y-0.5
              hover:shadow-[7px_7px_0_#E8B85C]
              transition-all"
          >
            🛍️ اختاري عرضك المناسب
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-[1140px] mx-auto px-4 py-20 md:py-24" dir="rtl">
      {/* ─── Head ─── */}
      <div className="text-center max-w-[660px] mx-auto mb-11">
        <span className="inline-flex items-center gap-1.5 px-5 py-2 mb-4 rounded-full bg-white border-2 border-[#2B1A3F] text-[13px] font-extrabold text-[#2B1A3F]">
          ✨ تخصيص طلبك
        </span>

        <h2 className="text-3xl md:text-5xl font-black leading-tight mb-3 text-[#2B1A3F]">
          اختاري تفاصيل{" "}
          <span className="bg-gradient-to-l from-[#2B1A3F] to-[#E8B85C] bg-clip-text text-transparent">
            العرض
          </span>
        </h2>

        <p className="text-[#6B5B7A] text-sm md:text-base mb-4">
          حدّدي المنتج واللون والمقاس لكل قطعة في العرض 🎀
        </p>

        {/* Selected offer */}
        <div className="flex items-center justify-between gap-2.5 max-w-[480px] mx-auto px-4 py-3 mb-3.5 bg-white border-[2.5px] border-dashed border-[#FBD68B] rounded-2xl text-[13.5px] font-extrabold shadow-[0_8px_20px_-10px_rgba(43,26,63,0.15)]">
          <span className="text-[#2B1A3F]">
            🎁 عرضك المختار: <b className="text-[#2B1A3F]">{selectedOffer.name}</b>
          </span>
          <span className="text-base font-black px-3 py-0.5 rounded-full bg-[#FBD68B] border-2 border-[#2B1A3F] text-[#2B1A3F]">
            {finalPrice} ج
          </span>
        </div>

        {/* Progress */}
        <div className="max-w-[420px] mx-auto">
          <div className="flex justify-between text-xs font-extrabold text-[#6B5B7A] mb-2">
            <span>تقدم الطلب</span>
            <span className="text-[#2B1A3F]">
              {completedCount}/{pieces.length}
            </span>
          </div>
          <div className="h-2.5 bg-[#FDF3DA] rounded-full overflow-hidden border-[1.5px] border-[#2B1A3F]">
            <div
              className="h-full bg-gradient-to-l from-[#FBD68B] to-[#E8B85C] rounded-full transition-[width] duration-400"
              style={{ width: `${progress}%` }}
            />
          </div>
          {progress === 100 && (
            <p className="mt-2 text-xs font-extrabold text-[#4CAF88] text-center">
              ✨ جميع القطع مكتملة!
            </p>
          )}
        </div>
      </div>

      {/* ─── Pieces Grid ─── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-2">
        {pieces.map((piece) => {
          const product = getProduct(piece);
          const colors = getColors(piece);
          const sizes = getSizes(piece);
          const isDone = completedPieces[piece.uid];
          const availableProducts = productsByPiece[piece.uid] || [];
          const typeInfo = TYPE_LABELS[piece.type] || {
            label: piece.type,
            emoji: "📦",
          };

          return (
            <div
              key={piece.uid}
              className={`relative bg-white rounded-2xl border-[2.5px] border-[#2B1A3F] px-5 pt-6 pb-5 transition-all duration-250
                ${
                  isDone
                    ? "shadow-[6px_6px_0_#7BD9B0] hover:shadow-[10px_10px_0_#7BD9B0]"
                    : "shadow-[6px_6px_0_rgba(43,26,63,0.18)] hover:shadow-[10px_10px_0_#FBD68B] hover:-translate-x-0.5 hover:-translate-y-0.5"
                }`}
            >
              {/* Tape */}
              <span className="absolute -top-[11px] left-1/2 -translate-x-1/2 -rotate-3 w-[60px] h-5 bg-[#FBD68B] opacity-95 shadow-md rounded-sm pointer-events-none" />

              {/* Head */}
              <div className="flex items-center gap-3 pb-3.5 mb-4 border-b-2 border-dashed border-[#EDE3D0]">
                <div
                  className={`shrink-0 w-10 h-10 rounded-xl grid place-items-center text-[15px] font-black border-2 border-[#2B1A3F]
                    ${
                      isDone
                        ? "bg-[#FBD68B] text-[#2B1A3F]"
                        : "bg-[#FDF3DA] text-[#2B1A3F]"
                    }`}
                >
                  {isDone ? "✓" : piece.index}
                </div>
                <div>
                  <p className="m-0 text-[10.5px] font-extrabold text-[#6B5B7A]">
                    {typeInfo.emoji} {typeInfo.label}
                  </p>
                  <p className="m-0 text-[17px] font-black leading-none text-[#2B1A3F]">
                    #{piece.index}
                  </p>
                </div>
                {product && (
                  <span className="ms-auto text-[10.5px] font-extrabold px-2.5 py-1 rounded-full bg-[#2B1A3F] text-[#FBD68B] max-w-[120px] truncate">
                    {product.name}
                  </span>
                )}
              </div>

              {/* Product */}
              <div className="mb-3.5">
                <label className="flex items-center gap-1.5 text-[12.5px] font-extrabold text-[#2B1A3F] mb-1.5">
                  {typeInfo.emoji} {typeInfo.label}
                </label>
                <Dropdown
                  open={openDropdown === `p-${piece.uid}`}
                  onToggle={() =>
                    setOpenDropdown(
                      openDropdown === `p-${piece.uid}`
                        ? null
                        : `p-${piece.uid}`
                    )
                  }
                  placeholder={`اختاري ${typeInfo.label}`}
                  value={
                    product
                      ? { label: product.name, img: getProductImage(product) }
                      : null
                  }
                  options={availableProducts.map((p) => ({
                    value: p.id,
                    label: p.name,
                    img: getProductImage(p),
                  }))}
                  onSelect={(opt) =>
                    handleChange(piece.uid, "productId", opt.value)
                  }
                  showThumb
                />
              </div>

              {/* Color */}
              <div className="mb-3.5">
                <label className="flex items-center gap-1.5 text-[12.5px] font-extrabold text-[#2B1A3F] mb-1.5">
                  🎨 اللون
                </label>
                <Dropdown
                  disabled={!piece.productId}
                  open={openDropdown === `c-${piece.uid}`}
                  onToggle={() =>
                    setOpenDropdown(
                      openDropdown === `c-${piece.uid}`
                        ? null
                        : `c-${piece.uid}`
                    )
                  }
                  placeholder="اختاري اللون"
                  value={
                    piece.color
                      ? {
                          label: piece.color,
                          img: colors.find((c) => c.color === piece.color)?.img,
                        }
                      : null
                  }
                  options={colors.map((c) => ({
                    value: c.color,
                    label: c.color,
                    img: c.img,
                  }))}
                  onSelect={(opt) =>
                    handleChange(piece.uid, "color", opt.value)
                  }
                  showThumb
                />
              </div>

              {/* Size */}
              <div>
                <label className="flex items-center gap-1.5 text-[12.5px] font-extrabold text-[#2B1A3F] mb-1.5">
                  📏 المقاس
                </label>
                <Dropdown
                  disabled={!piece.color}
                  open={openDropdown === `s-${piece.uid}`}
                  onToggle={() =>
                    setOpenDropdown(
                      openDropdown === `s-${piece.uid}`
                        ? null
                        : `s-${piece.uid}`
                    )
                  }
                  placeholder={
                    piece.color && sizes.length === 0
                      ? "لا توجد مقاسات لهذا اللون"
                      : "اختاري المقاس"
                  }
                  value={
                    selectedSizes[piece.uid]
                      ? {
                          label: `${selectedSizes[piece.uid]} — ${
                            sizes.find(
                              (s) => s.size === selectedSizes[piece.uid]
                            )?.age || ""
                          }`,
                        }
                      : null
                  }
                  options={sizes.map((s) => ({
                    value: s.size,
                    label: `${s.size} — ${s.age}`,
                    length: s.length,
                    soldOut: !!s.soldOut,
                  }))}
                  onSelect={(opt) =>
                    handleSize(piece.uid, opt.value, opt.length)
                  }
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* ─── Actions ─── */}
      <div className="flex flex-wrap gap-3.5 justify-center mt-11">
        <button
          type="button"
          disabled={!isFormValid || isSubmitting}
          onClick={handleAddOnly}
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full
            bg-white text-[#2B1A3F] font-extrabold text-[14.5px]
            border-[2.5px] border-[#2B1A3F]
            shadow-[5px_5px_0_#FBD68B]
            hover:-translate-x-0.5 hover:-translate-y-0.5
            hover:shadow-[7px_7px_0_#E8B85C] hover:bg-[#FDF3DA]
            disabled:opacity-50 disabled:cursor-not-allowed
            disabled:shadow-[5px_5px_0_rgba(43,26,63,0.15)]
            disabled:hover:translate-x-0 disabled:hover:translate-y-0
            transition-all"
        >
          🛒 إضافة للسلة
        </button>
        <button
          type="button"
          disabled={!isFormValid || isSubmitting}
          onClick={handleBuyNow}
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full
            bg-[#2B1A3F] text-[#FBD68B] font-extrabold text-[14.5px]
            border-[2.5px] border-[#2B1A3F]
            shadow-[5px_5px_0_#FBD68B]
            hover:-translate-x-0.5 hover:-translate-y-0.5
            hover:shadow-[7px_7px_0_#E8B85C]
            disabled:opacity-50 disabled:cursor-not-allowed
            disabled:shadow-[5px_5px_0_rgba(43,26,63,0.15)]
            disabled:hover:translate-x-0 disabled:hover:translate-y-0
            transition-all"
        >
          💳 شراء الآن
        </button>
      </div>
    </section>
  );
}
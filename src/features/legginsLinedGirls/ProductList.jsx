// src/features/legginsLinedGirls/ProductList.jsx
import { useState, useMemo } from "react";
import { winterLined } from "../../data/WinterLined";

/* ================= ProductCard ================= */
function ProductCard({ product, title, sel }) {
  const { color, size, colorIdx, sizeIdx } = sel;

  return (
    <article className="rounded-[20px] border border-[#2B1A3F]/10 bg-white p-3 md:p-4">
      {/* الصورة الرئيسية + الصور المصغرة جنبها */}
      <div className="flex gap-2.5">
        {/* الصور المصغرة (عمودي) */}
        <div className="flex flex-col gap-2" role="radiogroup" aria-label="اللون">
          {product.productColors.map((c, i) => (
            <button
              key={c.color}
              type="button"
              role="radio"
              aria-checked={i === colorIdx}
              aria-label={c.color}
              title={c.color}
              onClick={() => sel.pickColor(i)}
              className={`relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border-2 bg-[#F4F0FA] transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B1A3F] sm:h-14 sm:w-14 ${
                i === colorIdx
                  ? 'border-[#2B1A3F] ring-2 ring-[#FBD68B] ring-offset-1'
                  : 'border-transparent hover:border-[#2B1A3F]/30'
              }`}
            >
              <img src={c.img} alt={c.color} loading="lazy" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>

        {/* الصورة الرئيسية */}
        <div className="relative aspect-[4/5] flex-1 overflow-hidden rounded-xl bg-[#F4F0FA]">
          <img
            key={color.img}
            src={color.img}
            alt={`${product.name} - ${color.color}`}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <span className="absolute start-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-bold text-[#2B1A3F] backdrop-blur">
            {color.color}
          </span>
        </div>
      </div>

      {/* التفاصيل */}
      <h3 className="ll-display mt-3 text-base font-extrabold text-[#2B1A3F]">{title}</h3>

      {/* المقاس */}
      <div className="mt-2.5">
        <p className="mb-1.5 text-xs font-bold text-[#2B1A3F]">
          المقاس <span className="ms-1 font-normal text-[#2B1A3F]/60">{size.age}</span>
        </p>
        <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="المقاس">
          {color.sizes.map((s, i) => (
            <button
              key={s.size}
              type="button"
              role="radio"
              aria-checked={i === sizeIdx}
              disabled={s.soldOut}
              onClick={() => sel.setSizeIdx(i)}
              className={`min-w-[40px] rounded-lg border px-2 py-1.5 text-xs font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B1A3F] ${
                s.soldOut
                  ? 'cursor-not-allowed border-transparent bg-[#F1F1F1] text-[#2B1A3F]/30 line-through'
                  : i === sizeIdx
                  ? 'border-[#2B1A3F] bg-[#2B1A3F] text-white'
                  : 'border-[#2B1A3F]/15 bg-white text-[#2B1A3F] hover:border-[#2B1A3F]'
              }`}
            >
              {s.size}
            </button>
          ))}
        </div>
      </div>
    </article>
  );
}

/* ================= helpers ================= */
function firstAvailable(sizes) {
  const index = sizes.findIndex((size) => !size.soldOut);
  return index >= 0 ? index : 0;
}

/* ================= useSelection ================= */
function useSelection(product, initialQty = 1) {
  const [colorIdx, setColorIdx] = useState(0);

  const [sizeIdx, setSizeIdx] = useState(() =>
    firstAvailable(product.productColors[0].sizes)
  );

  const [qty, setQty] = useState(initialQty);

  const color = product.productColors[colorIdx];
  const size = color.sizes[sizeIdx];

  const pickColor = (i) => {
    const sizes = product.productColors[i].sizes;
    const same = sizes.findIndex(
      (s) => s.size === size.size && !s.soldOut
    );
    setColorIdx(i);
    setSizeIdx(same >= 0 ? same : firstAvailable(sizes));
  };

  return {
    colorIdx,
    sizeIdx,
    qty,
    color,
    size,
    pickColor,
    setSizeIdx,
    setQty,
  };
}

/* ================= ProductList ================= */
function ProductList({ category = "leggins-girls-fur" }) {
  /* ✅ فلترة المنتجات حسب الكاتيجوري */
  const { leggins, socks } = useMemo(() => {
    const list = winterLined.filter((p) => p.category === category);

    // fallback لو الكاتيجوري مش موجود
    const fallback = winterLined.filter(
      (p) => p.category === "leggins-girls-fur"
    );
    const items = list.length ? list : fallback;

    return {
      leggins: items.find((p) => p.name?.includes("ليجن")) || items[0],
      socks:
        items.find((p) => p.name?.includes("شربات")) ||
        items.find((p) => p.id?.includes("Sock")) ||
        items[1],
    };
  }, [category]);

  // لو مفيش منتجات خالص، اخرجي
  if (!leggins) return null;

  return (
    <ProductListInner leggins={leggins} socks={socks} />
  );
}

/* ================= Inner (عشان الـ hooks ما تبقاش شرطية) ================= */
function ProductListInner({ leggins, socks }) {
  const legSel = useSelection(leggins, 1);
  const sockSel = useSelection(socks, 0);

  return (
    <section
      id="shop"
      className="ll-body mx-auto max-w-[1280px] px-6 py-16 md:py-24"
    >
      <div className="max-w-2xl">
        <h2 className="ll-display text-3xl font-black leading-[1.25] text-[#2B1A3F] md:text-4xl md:leading-[1.2]">
          اللوك الشتوي كامل
        </h2>
        <p className="mt-3 text-base leading-relaxed text-[#2B1A3F]/70 md:text-lg">
          اختاري اللون والمقاس والكمية. اختاري صور الألوان من الجنب عشان تشوفي كل درجة.
        </p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2 md:gap-5">
        <ProductCard product={leggins} title="الليجن" sel={legSel} />
        {socks && <ProductCard product={socks} title="الشرابات" sel={sockSel} />}
      </div>
    </section>
  );
}

export default ProductList;
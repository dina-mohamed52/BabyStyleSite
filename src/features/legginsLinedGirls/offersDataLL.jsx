// src/features/legginsGirlsFur/offersDataLL.js

/**
 * كل عرض فيه:
 * - id, name, price, tag
 * - items: مصفوفة بتحدد كل قطعة ونوعها
 *   type: "leggins" | "socks"  (أو أي نوع جديد تضيفيه)
 *
 * 
 */

export const offersData = {
  kids: {
    title: "عروض البناتي",
    subtitle: "أطقم ليجن وشرابات — أسعار خاصة",
    icon: "🎀",
    offers: [
      {
        id: "k-1",
        name: "ليجن واحدة",
        price: 250,
        tag: null,
        items: [{ type: "leggins" }],
      },
      {
        id: "k-2",
        name: "2 ليجن",
        price: 480,
        tag: "توفير",
        items: [{ type: "leggins" }, { type: "leggins" }],
      },
      {
        id: "k-3",
        name: "3 ليجن",
        price: 700,
        tag: null,
        items: [
          { type: "leggins" },
          { type: "leggins" },
          { type: "leggins" },
        ],
      },
      {
        id: "k-4",
        name: "4 ليجن",
        price: 880,
        tag: "الأكثر طلباً",
        items: [
          { type: "leggins" },
          { type: "leggins" },
          { type: "leggins" },
          { type: "leggins" },
        ],
      },
      {
        id: "k-5",
        name: "4 شرابات",
        price: 250,
        tag: null,
        items: [
          { type: "socks" },
          { type: "socks" },
          { type: "socks" },
          { type: "socks" },
        ],
      },
      {
        id: "k-6",
        name: "6 شرابات",
        price: 330,
        tag: "قيمة",
        items: [
          { type: "socks" },
          { type: "socks" },
          { type: "socks" },
          { type: "socks" },
          { type: "socks" },
          { type: "socks" },
        ],
      },
      {
        id: "k-7",
        name: "ليجن + 3 شرابات",
        price: 400,
        tag: "عرض مميز",
        items: [
          { type: "leggins" },
          { type: "socks" },
          { type: "socks" },
          { type: "socks" },
        ],
      },
      {
        id: "k-8",
        name: "2 ليجن + 6 شرابات",
        price: 750,
        tag: "أفضل عرض",
        items: [
          { type: "leggins" },
          { type: "leggins" },
          { type: "socks" },
          { type: "socks" },
          { type: "socks" },
          { type: "socks" },
          { type: "socks" },
          { type: "socks" },
        ],
      },
    ],
  },

  women: {
    title: "عروض الحريمي",
    subtitle: "أطقم ليجن وشرابات — أسعار خاصة",
    icon: "👑",
    offers: [
      {
        id: "w-1",
        name: "ليجن واحدة",
        price: 325,
        tag: null,
        items: [{ type: "leggins" }],
      },
      {
        id: "w-2",
        name: "2 ليجن",
        price: 600,
        tag: "توفير",
        items: [{ type: "leggins" }, { type: "leggins" }],
      },
      {
        id: "w-3",
        name: "4 شرابات",
        price: 240,
        tag: null,
        items: [
          { type: "socks" },
          { type: "socks" },
          { type: "socks" },
          { type: "socks" },
        ],
      },
      {
        id: "w-4",
        name: "6 شرابات",
        price: 330,
        tag: "قيمة",
        items: [
          { type: "socks" },
          { type: "socks" },
          { type: "socks" },
          { type: "socks" },
          { type: "socks" },
          { type: "socks" },
        ],
      },
      {
        id: "w-5",
        name: "ليجن + 3 شرابات",
        price: 480,
        tag: "عرض مميز",
        items: [
          { type: "leggins" },
          { type: "socks" },
          { type: "socks" },
          { type: "socks" },
        ],
      },
      {
        id: "w-6",
        name: "2 ليجن + 6 شرابات",
        price: 800,
        tag: "أفضل عرض",
        items: [
          { type: "leggins" },
          { type: "leggins" },
          { type: "socks" },
          { type: "socks" },
          { type: "socks" },
          { type: "socks" },
          { type: "socks" },
          { type: "socks" },
        ],
      },
    ],
  },
};

/* ── Helper: تجيب المنتجات المتاحة حسب النوع والكاتيجوري ── */
export const getProductsByType = (winterLined, categoryKey, type) => {
  const inCategory = winterLined.filter((p) => p.category === categoryKey);

  if (type === "socks") {
    return inCategory.filter(
      (p) => p.name.includes("شربات") || p.id.toLowerCase().includes("socks")
    );
  }

  if (type === "leggins") {
    return inCategory.filter(
      (p) =>
        (p.name.includes("ليجن") || p.id.toLowerCase().includes("leggins")) &&
        !p.name.includes("شربات")
    );
  }

  // لو نوع جديد مش معروف → نرجع كل منتجات الكاتيجوري
  return inCategory;
};

/* ── Helper: اسم النوع بالعربي ── */
export const TYPE_LABELS = {
  leggins: { label: "ليجن", emoji: "🧵" },
  socks: { label: "شربات", emoji: "🧦" },
};
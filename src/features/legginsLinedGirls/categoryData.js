// src/features/legginsGirlsFur/categoryData.js
import { offersData } from "./offersDataLL";

/* ── Base URLs ── */
const IMG_BASE =
  "https://images.baby-style-store.com/%D9%84%D9%8A%D8%AC%D9%86%20%D9%81%D8%B1%D9%88%20%D8%A8%D9%86%D8%A7%D8%AA%D9%8A%2B%20%D8%B4%D8%B1%D8%A8%D8%A7%D8%AA%20%D8%AF%D9%81%D8%A7%D9%8A%D8%A9/%D9%84%D9%8A%D8%AC%D9%86%20%D9%81%D8%B1%D9%88%20%D8%A8%D9%86%D8%A7%D8%AA%D9%8A";

const SOCKS_BASE =
  "https://images.baby-style-store.com/%D9%84%D9%8A%D8%AC%D9%86%20%D9%81%D8%B1%D9%88%20%D8%A8%D9%86%D8%A7%D8%AA%D9%8A%2B%20%D8%B4%D8%B1%D8%A8%D8%A7%D8%AA%20%D8%AF%D9%81%D8%A7%D9%8A%D8%A9/%D8%B4%D8%B1%D8%A8%D8%A7%D8%AA%20%D8%AF%D9%81%D8%A7%D9%8A%D9%87%20%D8%A8%D9%86%D8%A7%D8%AA%D9%8A";

/* ── صور الماتريال ── */
const MATERIAL_IMAGES = [
  {
    src: `${IMG_BASE}/fleece_tights_four_colors.webp`,
    alt: "تشكيلة ألوان الليجن المبطن فرو",
    caption: "ألوان سهلة تناسب كل لوك",
  },
  {
    src: `${IMG_BASE}/off_white_fleece_tights.webp`,
    alt: "ليجن مبطن فرو أوف وايت",
    caption: "بطانة فرو ناعمة من الداخل",
  },
];

export const CATEGORY_DATA = {
  /* ═══════════════════════════════════════════
     👑 حريمي
  ═══════════════════════════════════════════ */
  "leggins-women-fur": {
    key: "women",
    badge: "👑 حريمي",

    hero: {
      image:
        "https://images.baby-style-store.com/.../ح-دفايه-مجمع.webp",
      title: "ليجن مبطن فرو حريمي",
      subtitle: "خصر عالي ودفا طول اليوم",
      description:
        "شربات دفاية + ليجن مبطن فرو ناعم — أناقة ودفء في قطعة واحدة.",
    },

    benefits: [
      { title: "بطانة فرو ناعمة", text: "دفء من غير حكّة طول اليوم." },
      { title: "خصر عالي", text: "شد ومظهر أنيق تحت أي لوك." },
      { title: "كل ما تزيدي، توفري", text: "أسعار خاصة للكميات." },
      { title: "ألوان سهلة", text: "أسود، بيج، أوف وايت، نبيتي." },
    ],

    sizes: [
      { size: "S", age: "من 38 ل 42" },
      { size: "M", age: "من 42 ل 46" },
      { size: "L", age: "من 46 ل 50" },
      { size: "XL", age: "من 50 ل 54" },
    ],

    finalCta: {
      title: "دفّي نفسك في الشتا",
      desc: "ليجن مبطن فرو وشرابات دافية. كل ما تزيدي، توفري أكتر.",
      button: "تسوّقي دلوقتي",
    },

    /* ── صور وفيديو الطبيعة ── */
    realLife: {
      title: "على الطبيعة",
      subtitle: "شوفي الشكل الحقيقي قبل ما تطلبي 👑",
      images: [
        {
          src: `${IMG_BASE}/leggings_rotated_90_right.webp`,
          alt: "ليجن مبطن فرو حريمي",
          caption: "ليجن مبطن فرو — شكل من الجنب",
        },
        {
          src: `${SOCKS_BASE}/stacked_socks_navy.webp`,
          alt: "شرابات دفاية حريمي",
          caption: "شرابات دفاية — كحلي",
        },
        {
          src: `${IMG_BASE}/mila_products_no_logo.webp`,
          alt: "تشكيلة الليجن الفرو",
          caption: "كل الألوان المتاحة",
        },
      ],
      video: {
        src: `${IMG_BASE}/reallifeG.mp4`,
        poster: `${IMG_BASE}/mila_products_no_logo.webp`,
      },
    },

    /* ── الماتريال ── */
    material: {
      title: "نعومة تحسّيها من أول لمسة",
      subtitle:
        "فرو ناعم من الداخل + خامة خارجية أنيقة — دفء مضاعف للشتا القارس.",
      images: MATERIAL_IMAGES,
      features: [
        {
          emoji: "☁️",
          title: "فرو ناعم من الداخل",
          desc: "بطانة حريرية دافئة بدون حكّة — مريحة على البشرة طول اليوم.",
        },
        {
          emoji: "🌈",
          title: "قطن مرن يسمح بالحركة",
          desc: "خامة خارجية مطاطية بتتحرك مع الجسم — حرية كاملة في المشي والشغل.",
        },
        {
          emoji: "✨",
          title: "خياطة دقيقة وتشطيب نظيف",
          desc: "درزات متينة وشكل نهائي مرتب — بتدوم مع الغسيل المتكرر.",
        },
      ],
    },
  },

  /* ═══════════════════════════════════════════
     🎀 بناتي
  ═══════════════════════════════════════════ */
  "leggins-girls-fur": {
    key: "kids",
    badge: "🎀 بناتي",

    hero: {
      image:
        "https://images.baby-style-store.com/.../fleece_tights_four_colors.webp",
      title: "ليجن مبطن فرو بناتي",
      subtitle: "بطانة فرو ناعمة للعب والجري",
      description: "دفء من غير حكّة — من 3 لـ 12 سنة.",
    },

    benefits: [
      {
        title: "بطانة فرو ناعمة",
        text: "دفء من غير حكّة، حنين على جلد البنات.",
      },
      {
        title: "مقاسات مريحة",
        text: "من 3 لـ 12 سنة، مطاطي وثابت.",
      },
      {
        title: "كل ما تزيدي، توفري",
        text: "أسعار خاصة للكميات.",
      },
      { title: "ألوان سهلة", text: "أسود، بيج، أوف وايت." },
    ],

    sizes: [
      { size: "S", age: "من 3 ل 6 سنين" },
      { size: "M", age: "من 6 ل 8 سنين" },
      { size: "L", age: "من 9 ل 12 سنة" },
    ],

    finalCta: {
      title: "دفّي بنتك في الشتا",
      desc: "ليجن مبطن فرو وشرابات دافية. كل ما تزيدي، توفري أكتر.",
      button: "تسوّقي دلوقتي",
    },

    /* ── صور وفيديو الطبيعة ── */
    realLife: {
      title: "على الطبيعة",
      subtitle: "شوفي الشكل الحقيقي على البنات قبل ما تطلبي 🎀",
      images: [
        {
          src: `${SOCKS_BASE}/stacked_socks_navy.webp`,
          alt: "شرابات دفاية بناتي",
          caption: "شرابات دفاية — كحلي",
        },
        {
          src: `${IMG_BASE}/leggings_rotated_90_right.webp`,
          alt: "ليجن مبطن فرو بناتي",
          caption: "ليجن مبطن فرو — شكل من الجنب",
        },
        {
          src: `${IMG_BASE}/mila_products_no_logo.webp`,
          alt: "تشكيلة المنتجات",
          caption: "كل الألوان المتاحة",
        },
      ],
      video: {
        src: `https://images.baby-style-store.com/%D9%84%D9%8A%D8%AC%D9%86%20%D9%81%D8%B1%D9%88%20%D8%A8%D9%86%D8%A7%D8%AA%D9%8A%2B%20%D8%B4%D8%B1%D8%A8%D8%A7%D8%AA%20%D8%AF%D9%81%D8%A7%D9%8A%D8%A9/reallifeG.mp4`,
        poster: `${IMG_BASE}/mila_products_no_logo.webp`,
      },
    },

    /* ── الماتريال ── */
    material: {
      title: "نعومة تحسّيها من أول لمسة",
      subtitle:
        "فرو ناعم من الداخل + خامة خارجية أنيقة — دفء مضاعف للشتا القارس.",
      images: MATERIAL_IMAGES,
      features: [
        {
          emoji: "☁️",
          title: "فرو ناعم من الداخل",
          desc: "بطانة حريرية دافئة بدون حكّة — حنين على جلد البنات.",
        },
        {
          emoji: "🌈",
          title: "قطن مرن يسمح بالحركة",
          desc: "خامة مطاطية بتتحرك مع الجسم — حرية كاملة في اللعب والجري.",
        },
        {
          emoji: "✨",
          title: "خياطة دقيقة وتشطيب نظيف",
          desc: "درزات متينة وشكل مرتب — بتدوم مع غسيل الماما المتكرر.",
        },
      ],
    },
  },
};

const DEFAULT_CATEGORY = "leggins-women-fur";

export const getCategoryData = (category) => {
  const config = CATEGORY_DATA[category] || CATEGORY_DATA[DEFAULT_CATEGORY];
  return {
    ...config,
    categoryKey: category in CATEGORY_DATA ? category : DEFAULT_CATEGORY,
    offers: offersData[config.key],
  };
};
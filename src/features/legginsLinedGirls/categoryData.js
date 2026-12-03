// src/features/legginsGirlsFur/categoryData.js
import { offersData } from "./offersDataLL";

export const CATEGORY_DATA = {
  "leggins-women-fur": {
    key: "women",
    badge: "👑 حريمي",
    hero: {
      image: "https://images.baby-style-store.com/.../ح-دفايه-مجمع.webp",
      title: "ليجن مبطن فرو حريمي",
      subtitle: "خصر عالي ودفا طول اليوم",
      description: "شربات دفاية + ليجن مبطن فرو ناعم — أناقة ودفء في قطعة واحدة.",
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
  },

  "leggins-girls-fur": {
    key: "kids",
    badge: "🎀 بناتي",
    hero: {
      image: "https://images.baby-style-store.com/.../fleece_tights_four_colors.webp",
      title: "ليجن مبطن فرو بناتي",
      subtitle: "بطانة فرو ناعمة للعب والجري",
      description: "دفء من غير حكّة — من 3 لـ 12 سنة.",
    },
    benefits: [
      { title: "بطانة فرو ناعمة", text: "دفء من غير حكّة، حنين على جلد البنات." },
      { title: "مقاسات مريحة", text: "من 3 لـ 12 سنة، مطاطي وثابت." },
      { title: "كل ما تزيدي، توفري", text: "أسعار خاصة للكميات." },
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

const IMG_WOMEN =
  'https://images.baby-style-store.com/%D9%84%D9%8A%D8%AC%D9%86%20%D9%81%D8%B1%D9%88%20%D8%AD%D8%B1%D9%8A%D9%85%D9%8A-%D8%B4%D8%B1%D8%A8%D8%A7%D8%AA%20%D8%AF%D9%81%D8%A7%D9%8A%D9%87/%D8%B4%D8%B1%D8%A8%D8%A7%D8%AA-%D8%AF%D9%81%D8%A7%D9%8A%D8%A9/%D8%AD-%D8%AF%D9%81%D8%A7%D9%8A%D9%87-%D9%85%D8%AC%D9%85%D8%B9.webp';

const IMG_GIRLS =
  'https://images.baby-style-store.com/%D9%84%D9%8A%D8%AC%D9%86%20%D9%81%D8%B1%D9%88%20%D8%A8%D9%86%D8%A7%D8%AA%D9%8A%2B%20%D8%B4%D8%B1%D8%A8%D8%A7%D8%AA%20%D8%AF%D9%81%D8%A7%D9%8A%D8%A9/%D9%84%D9%8A%D8%AC%D9%86%20%D9%81%D8%B1%D9%88%20%D8%A8%D9%86%D8%A7%D8%AA%D9%8A/fleece_tights_four_colors.webp';

const HERO_VIDEO =
  'https://images.baby-style-store.com/%D9%84%D9%8A%D8%AC%D9%86%20%D9%81%D8%B1%D9%88%20%D8%A8%D9%86%D8%A7%D8%AA%D9%8A%2B%20%D8%B4%D8%B1%D8%A8%D8%A7%D8%AA%20%D8%AF%D9%81%D8%A7%D9%8A%D8%A9/4153410-uhd_3840_2160_25fps.mp4';

const createHero = ({
  image,
  badge,
  titleLine1,
  titleLine2,
  description,
  rating,
  reviews,
  ctaText,
}) => ({
  image,
  video: HERO_VIDEO,
  badge,
  titleLine1,
  titleLine2,
  description,
  rating,
  reviews,
  ctaHref: '#products',
  ctaText,
  secondaryHref: '#best',
  secondaryText: 'الأكثر مبيعاً',
});

export const defaultHero = createHero({
  image: IMG_WOMEN,
  badge: 'Winter 2026',
  titleLine1: 'دفا بشياكة',
  titleLine2: 'لكِ ولبنوتك.',
  description: 'ليجن مبطن وشربات دفاية — خامات ناعمة ومقاسات مظبوطة.',
  rating: '٤.٩',
  reviews: '٢٤٠',
  ctaText: 'تسوقي الآن',
});

export const heroByCategory = {
  women: createHero({
    image: IMG_WOMEN,
    badge: 'Winter 2026',
    titleLine1: 'دفا حريمي',
    titleLine2: 'بشياكة عالية.',
    description: 'ليجن مبطن حريمي — خصر عالي ودفا طول اليوم.',
    rating: '٤.٩',
    reviews: '٢٤٠',
    ctaText: 'تسوقي الحريمي',
  }),

  girls: createHero({
    image: IMG_GIRLS,
    badge: 'Winter 2026',
    titleLine1: 'دفا بناتي',
    titleLine2: 'للبنوتة الشقية.',
    description: 'ليجن مبطن بناتي — بطانة فرو ناعمة للعب والجري.',
    rating: '٤.٨',
    reviews: '١٨٧',
    ctaText: 'تسوقي البناتي',
  }),

  socks: createHero({
    image: IMG_GIRLS,
    badge: 'Winter 2026',
    titleLine1: 'شربات دفاية',
    titleLine2: 'لأولادك.',
    description: 'شربات سميكة وناعمة تكمّل اللوك.',
    rating: '٤.٧',
    reviews: '٣١٢',
    ctaText: 'تسوقي الشربات',
  }),
};

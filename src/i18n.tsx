import React, { createContext, useContext, useEffect, useState } from 'react';

type Language = 'en' | 'ar';

type Translations = Record<string, string>;

const en: Translations = {
  home: 'Home',
  explore: 'Explore',
  subscriptions: 'Subscriptions',
  library: 'Library',
  history: 'History',
  watchLater: 'Watch Later',
  likedVideos: 'Liked Videos',
  showMore: 'Show More',
  searchPlaceholder: 'Search videos, channels, topics...',
  forYou: 'For You',
  trending: 'Trending',
  shorts: 'Shorts',
  seeAll: 'See All',
  playVideo: 'Play Video',
  beta: 'Beta',
  today: 'Today',
  yesterday: 'Yesterday',
  latestSub: 'Latest from Subscriptions',
  trendingNow: 'Trending Now',
  popularGaming: 'Popular in Gaming',
  recent: 'Recent',
  upNext: 'Up next',
  subscribe: 'Subscribe',
  share: 'Share',
  download: 'Download',
  comments: 'Comments',
  views: 'views',
  subscribers: 'subscribers',
  lightMode: 'Light Mode',
  darkMode: 'Dark Mode',
  oledMode: 'OLED Mode (Pitch Black)',
  systemMode: 'System Mode',
  notifications: 'Notifications',
  noNotifications: 'No new notifications',
  profile: 'Profile',
  settings: 'Settings',
  signOut: 'Sign Out',
  store: 'Store',
  gallery: 'Gallery',
  videos: 'Videos',
  portfolio: 'Portfolio',
  about: 'About Me',
  projects: 'Projects',
  blog: 'Blog',
  cart: 'Cart',
  myAccount: 'My Account',
  dashboard: 'Dashboard',
  register: 'Register',
  more: 'More',
  showStories: 'Show Stories',
  storiesDescription: 'Display stories at the top of the home page',
  viewAll: 'View All',
  trendingProducts: 'Trending Products',
  popularProducts: 'Most Popular',
  featuredProducts: 'Featured Products',
  bestProducts: 'Best Sellers',
  storyCategories: 'Story Categories',
  selectStoryCategories: 'Select which categories appear as stories',
  boutique: 'Acrylic & Flowers'
};

const ar: Translations = {
  home: 'الصفحة الرئيسية',
  explore: 'استكشاف',
  subscriptions: 'الاشتراكات',
  library: 'المكتبة',
  history: 'السجل',
  watchLater: 'المشاهدة لاحقًا',
  likedVideos: 'الفيديوهات التي أعجبتني',
  showMore: 'عرض المزيد',
  searchPlaceholder: 'البحث عن مقاطع فيديو، قنوات، مواضيع...',
  forYou: 'لك',
  trending: 'المحتوى الرائج',
  shorts: 'Shorts',
  seeAll: 'عرض الكل',
  playVideo: 'تشغيل',
  beta: 'تجريبي',
  today: 'اليوم',
  yesterday: 'أمس',
  latestSub: 'أحدث الاشتراكات',
  trendingNow: 'المحتوى الرائج الآن',
  popularGaming: 'الألعاب الشائعة',
  recent: 'حديث',
  upNext: 'التالي',
  subscribe: 'اشتراك',
  share: 'مشاركة',
  download: 'تنزيل',
  comments: 'التعليقات',
  views: 'مشاهدات',
  subscribers: 'مشترك',
  lightMode: 'مظهر فاتح',
  darkMode: 'مظهر داكن',
  oledMode: 'وضع OLED (أسود نقي)',
  systemMode: 'مظهر النظام',
  notifications: 'الإشعارات',
  noNotifications: 'لا توجد إشعارات جديدة',
  profile: 'الملف الشخصي',
  settings: 'الإعدادات',
  signOut: 'تسجيل الخروج',
  store: 'المتجر',
  gallery: 'الصور والأعمال',
  videos: 'الفيديوهات',
  portfolio: 'البورتفوليو',
  about: 'من أنا',
  projects: 'المشاريع',
  blog: 'المدونة',
  cart: 'السلة',
  myAccount: 'حسابي',
  dashboard: 'لوحة التحكم',
  register: 'تسجيل',
  more: 'المزيد',
  showStories: 'إظهار القصص',
  storiesDescription: 'عرض القصص في أعلى الصفحة الرئيسية',
  viewAll: 'عرض الكل',
  trendingProducts: 'المنتجات الرائجة',
  popularProducts: 'الأكثر مبيعاً',
  featuredProducts: 'المنتجات المميزة',
  bestProducts: 'أفضل المنتجات',
  storyCategories: 'فئات القصص',
  selectStoryCategories: 'حدد الفئات التي تظهر كقصص',
  boutique: 'أكريليك وزهور'
};

const translations = { en, ar };

type LanguageContextType = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: keyof Translations) => string;
};

const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  setLanguage: () => {},
  t: (key) => en[key],
});

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [language, setLanguage] = useState<Language>(() => {
    return localStorage.getItem('app-language') as Language || 'en';
  });

  useEffect(() => {
    localStorage.setItem('app-language', language);
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: keyof Translations) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);

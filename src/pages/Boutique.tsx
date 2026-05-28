import React from 'react';
import { useLanguage } from '../i18n';
import { ShoppingBag, PenTool, Truck, ShieldCheck, Sparkles, ChevronRight, ChevronLeft, Instagram, MessageCircle, Package, CheckCircle, Heart, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../contexts/WishlistContext';

const content = {
  en: {
    heroTitle1: 'Acrylic Design',
    heroTitle2: '& Flower Beauty',
    heroSub: 'Beauty makes the difference',
    heroDesc: 'Unique pieces combining creativity and quality execution adding an elegant touch to every occasion.',
    btnShop: 'Shop Now',
    btnCustom: 'Custom Designs',
    featFast: 'Fast Delivery',
    featFastDesc: 'Inside the Kingdom',
    featCustom: 'Custom Design',
    featCustomDesc: 'According to your taste',
    featQuality: 'High Quality',
    featQualityDesc: 'Carefully selected materials',
    featUnique: 'Unique Designs',
    featUniqueDesc: 'Creativity in every piece',
    browseCat: 'Browse Categories',
    cat1: 'Home Decor',
    cat2: 'Gifts & Occasions',
    cat3: 'Flower Arrangements',
    cat4: 'Acrylic Designs',
    bestSellers: 'Best Sellers',
    viewAll: 'View All',
    bannerTitle: 'We design your ideas and turn them into a unique piece',
    bannerSub: 'Beauty lasts.. a touch of impact',
    btnOrderCustom: 'Order your design now',
    trust1: 'Elegant Gift Wrapping',
    trust2: '100% Secure Shopping',
    trust3: 'Fast Customer Service',
    trust4: 'Follow us on Instagram',
    prod1: 'Acrylic Plaque with quote',
    prod2: 'Natural Rose Bouquet',
    prod3: 'Luminous Acrylic Plaque',
    prod4: 'Elegant Rose Arrangement',
    currency: 'SAR'
  },
  ar: {
    heroTitle1: 'تصميم يجمع',
    heroTitle2: 'الجمال والإبداع',
    heroSub: '',
    heroDesc: 'تصاميم كريليك أنيقة وزهور طبيعية للمناسبات والديكور والهدايا',
    btnShop: 'تسوق الآن',
    btnCustom: 'تصاميم مخصصة',
    featFast: 'شحن سريع',
    featFastDesc: 'إلى جميع مناطق المملكة',
    featCustom: 'تصاميم فريدة',
    featCustomDesc: 'تصميم خاص لكل طلب',
    featQuality: 'مواد عالية الجودة',
    featQualityDesc: 'اكريليك شفاف وقوي',
    featUnique: 'تغليف راقي',
    featUniqueDesc: 'نهتم بكل التفاصيل',
    browseCat: 'تسوق من مجموعاتنا',
    cat1: 'طلبات خاصة',
    cat2: 'تنسيقات الزهور',
    cat3: 'تصاميم أكريليك',
    cat4: 'تصاميم أكريليك',
    bestSellers: 'وصل حديثاً',
    viewAll: 'عرض الكل',
    bannerTitle: 'جمال يدوم .. لمسة أثر',
    bannerSub: 'نهتم بكل تفصيلة لنقدم لك تجربة فريدة',
    btnOrderCustom: 'اطلب تصميمك الآن',
    trust1: 'خامات عالية الجودة',
    trust2: 'تصميم حسب الطلب',
    trust3: 'تغليف فاخر ومناسب للهدايا',
    trust4: 'دعم العملاء 24/7',
    prod1: 'لوحة أكريليك بعبارة',
    prod2: 'بوكية ورد طبيعي',
    prod3: 'لوحة أكريليك مضيئة',
    prod4: 'تنسيق ورد راقي',
    currency: 'ر.س'
  }
};

export function Boutique() {
  const { language } = useLanguage();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const c = content[language as keyof typeof content] || content.en;
  const isRtl = language === 'ar';
  const IconRight = isRtl ? ChevronLeft : ChevronRight;
  const IconLeft = isRtl ? ChevronRight : ChevronLeft;

  const categories = isRtl ? [
    { name: c.cat3, img: 'https://images.unsplash.com/photo-1591886960571-74d43a9d4166?w=500&q=80', btnText: 'تسوق الآن' },
    { name: c.cat2, img: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=500&q=80', btnText: 'تسوق الآن' },
    { name: c.cat1, img: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=500&q=80', btnText: 'اطلب الآن' },
  ] : [
    { name: c.cat1, img: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=500&q=80', btnText: 'Order Now' },
    { name: c.cat2, img: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=500&q=80', btnText: 'Shop Now' },
    { name: c.cat3, img: 'https://images.unsplash.com/photo-1591886960571-74d43a9d4166?w=500&q=80', btnText: 'Shop Now' },
  ];

  const products = [
    { name: c.prod1, price: '129', img: 'https://images.unsplash.com/photo-1600003014755-ba31aa59c4b6?w=500&q=80' },
    { name: c.prod2, price: '169', img: 'https://images.unsplash.com/photo-1591886960571-74d43a9d4166?w=500&q=80' },
    { name: c.prod3, price: '149', img: 'https://images.unsplash.com/photo-1622396481328-9b1b78cdd9fd?w=500&q=80' },
    { name: c.prod4, price: '179', img: 'https://images.unsplash.com/photo-1582794543139-8ac9cb4f2343?w=500&q=80' },
  ];

  return (
    <div className="w-full pb-12 font-sans overflow-hidden bg-[#EAE3D9] dark:bg-zinc-950 min-h-screen">
      <div className="max-w-[1200px] w-full mx-auto px-4 md:px-8">
        
        {/* HERO SECTION */}
        <div className="relative overflow-hidden mb-16 pt-8 md:pt-16">
           <div className="flex flex-col-reverse md:flex-row items-center">
             <div className="flex-1 z-10 flex flex-col justify-center pb-12 md:pb-32 pt-8 md:pt-0 pe-0 md:pe-8">
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#263627] dark:text-white mb-4 leading-[1.1]">
                  {c.heroTitle1} <br /> <span className="text-[#987A5B] dark:text-[#D2B582]">{c.heroTitle2}</span>
                </h1>
                
                {c.heroSub && (
                  <div className="flex items-center gap-4 mb-6 mt-4">
                    <div className="h-[1px] bg-[#263627]/30 dark:bg-white/30 flex-1 max-w-[60px]"></div>
                    <p className="text-[#263627]/70 dark:text-gray-300 font-medium text-lg tracking-wide">{c.heroSub}</p>
                    <div className="h-[1px] bg-[#263627]/30 dark:bg-white/30 flex-1 max-w-[30px]"></div>
                  </div>
                )}
                
                <p className="text-[#263627] font-semibold dark:text-gray-400 mb-10 max-w-sm text-lg md:text-xl leading-relaxed mt-6">
                  {c.heroDesc}
                </p>
                
                <div className="flex flex-wrap items-center gap-4">
                   <Link to="/store" className="bg-[#263627] hover:bg-[#1f2b1f] dark:bg-[#D2B582] dark:hover:bg-white dark:text-[#263627] text-white px-8 py-3.5 rounded-full font-bold transition-all flex items-center justify-center gap-2 shadow-lg min-w-[140px]">
                     <Sparkles size={18} /> {c.btnShop}
                   </Link>
                </div>
             </div>
             
             <div className="w-full md:w-[55%] relative h-[350px] md:h-[600px] flex-shrink-0">
               {/* Decorative faded background representing the hero image blending */}
               <div className={`absolute inset-0 bg-gradient-to-${isRtl ? 'l' : 'r'} from-[#EAE3D9] dark:from-zinc-950 via-transparent to-transparent z-10 w-1/4 hidden md:block`}></div>
               <div className={`absolute inset-0 bg-gradient-to-t from-[#EAE3D9] dark:from-zinc-950 via-transparent to-transparent z-10 h-1/4 mt-auto md:hidden`}></div>
               
               <img src="https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=1000&q=80" alt="Flowers" className="w-full h-full object-cover rounded-tr-[10rem] rounded-bl-[10rem] rounded-tl-2xl rounded-br-2xl md:rounded-tr-[15rem] md:rounded-bl-[15rem] md:rounded-tl-[3rem] md:rounded-br-[3rem] shadow-2xl" />
             </div>
           </div>
        </div>

        {/* FEATURES PILL */}
        <div className="bg-[#263627] rounded-[2rem] md:rounded-full p-4 md:px-8 md:py-6 mb-24 shadow-2xl transform md:-translate-y-28 relative z-20 mx-auto max-w-[1100px] border border-[#263627]/80">
           <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 text-[#987A5B] divide-x divide-transparent lg:divide-white/20 rtl:divide-x-reverse">
              <div className="flex flex-col md:flex-row items-center text-center md:text-start gap-4 justify-center">
                 <div className="w-12 h-12 rounded-full border border-[#987A5B] flex items-center justify-center flex-shrink-0 bg-transparent">
                   <Sparkles size={20} />
                 </div>
                 <div className="leading-tight">
                   <h4 className="font-bold text-sm md:text-base text-white">{c.featCustom}</h4>
                   <p className="text-xs text-white/70 mt-1">{c.featCustomDesc}</p>
                 </div>
              </div>
              
              <div className="flex flex-col md:flex-row items-center text-center md:text-start gap-4 justify-center">
                 <div className="w-12 h-12 rounded-full border border-[#987A5B] flex items-center justify-center flex-shrink-0 bg-transparent">
                   <Package size={20} />
                 </div>
                 <div className="leading-tight">
                   <h4 className="font-bold text-sm md:text-base text-white">{c.featQuality}</h4>
                   <p className="text-xs text-white/70 mt-1">{c.featQualityDesc}</p>
                 </div>
              </div>

              <div className="flex flex-col md:flex-row items-center text-center md:text-start gap-4 justify-center">
                 <div className="w-12 h-12 rounded-full border border-[#987A5B] flex items-center justify-center flex-shrink-0 bg-transparent">
                   <ShieldCheck size={20} />
                 </div>
                 <div className="leading-tight">
                   <h4 className="font-bold text-sm md:text-base text-white">{c.featUnique}</h4>
                   <p className="text-xs text-white/70 mt-1">{c.featUniqueDesc}</p>
                 </div>
              </div>

              <div className="flex flex-col md:flex-row items-center text-center md:text-start gap-4 justify-center">
                 <div className="w-12 h-12 rounded-full border border-[#987A5B] flex items-center justify-center flex-shrink-0 bg-transparent">
                   <Truck size={20} />
                 </div>
                 <div className="leading-tight">
                   <h4 className="font-bold text-sm md:text-base text-white">{c.featFast}</h4>
                   <p className="text-xs text-white/70 mt-1">{c.featFastDesc}</p>
                 </div>
              </div>
           </div>
        </div>

        {/* Categories */}
        <div className="mb-24 md:-mt-16">
          <div className="text-center mb-10 relative">
            <h2 className="text-2xl md:text-3xl font-bold text-[#263627] dark:text-white mb-3 bg-[#EAE3D9] dark:bg-zinc-950 inline-block px-4 relative z-10">{c.browseCat}</h2>
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-[#987A5B] opacity-30 -z-0"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
             {categories.map((cat, i) => (
                <div key={i} className="group cursor-pointer flex flex-col relative rounded-[2rem] overflow-hidden shadow-md hover:shadow-xl transition-shadow border border-[#263627]/10 aspect-[4/5] md:aspect-[3/4]">
                   <img src={cat.img} alt={cat.name} className="w-full h-full object-cover absolute inset-0 z-0 group-hover:scale-105 transition-transform duration-700" />
                   <div className="absolute inset-0 bg-gradient-to-t from-[#263627]/90 via-[#263627]/40 to-transparent z-10 flex flex-col justify-end p-8 text-center">
                      <h3 className="font-bold text-white text-2xl mb-4">{cat.name}</h3>
                      <button className="bg-transparent border border-white/50 text-white hover:bg-white hover:text-[#263627] px-6 py-2.5 rounded-full font-bold transition-colors w-fit mx-auto text-sm">
                        {cat.btnText}
                      </button>
                   </div>
                </div>
             ))}
          </div>
        </div>

        {/* Best Sellers */}
        <div className="mb-24">
          <div className="text-center mb-10 relative">
            <h2 className="text-2xl md:text-3xl font-bold text-[#263627] dark:text-white mb-3 bg-[#EAE3D9] dark:bg-zinc-950 inline-block px-4 relative z-10">{c.bestSellers}</h2>
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-[#987A5B] opacity-30 -z-0"></div>
          </div>

          <div className="flex items-center gap-4">
            <button className={`w-10 h-10 rounded-full bg-[#263627] text-white flex items-center justify-center flex-shrink-0 z-10 shadow-md ${isRtl ? '-ml-4' : '-mr-4'}`}>
              <IconRight size={20} />
            </button>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 w-full">
               {products.map((p, i) => (
                  <div key={i} className="block bg-[#F5F2EC] dark:bg-zinc-900 rounded-[2rem] overflow-hidden shadow-md hover:shadow-lg transition-all group border border-[#263627]/5 dark:border-zinc-800 relative flex flex-col">
                     <div className="relative aspect-[3/4] overflow-hidden bg-white dark:bg-zinc-800">
                        <Link to={`/product/${i + 1}`} className="absolute inset-0 z-0">
                           <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                        </Link>
                        
                        {/* Gradient Overlay for Text Visibility */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none z-10"></div>
                        
                        {/* Content ON Image */}
                        <div className="absolute bottom-0 left-0 right-0 p-4 z-20 flex flex-col gap-1 pointer-events-none text-center">
                           <Link to={`/product/${i + 1}`} className="pointer-events-auto block mb-1">
                              <h3 className="font-bold text-white leading-tight drop-shadow-md text-lg line-clamp-1">{p.name}</h3>
                           </Link>
                           
                           {/* Stars Rating */}
                           <div className="flex items-center justify-center gap-1 text-[#FFD700] mb-1">
                              {[...Array(5)].map((_, idx) => (
                                 <svg key={idx} className={`w-3.5 h-3.5 ${idx < 4 ? 'fill-current' : 'text-white/30 fill-current'}`} viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                              ))}
                              <span className="text-white/80 text-[10px] mx-1 mt-0.5 font-medium">(4.0)</span>
                           </div>

                           <span className="font-bold text-xl text-white drop-shadow-md">
                              {p.price} <span className="text-xs font-normal text-white/80">{c.currency}</span>
                           </span>
                        </div>
                        
                        {/* Wishlist Button */}
                        <button 
                          className="absolute top-4 end-4 z-20 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white flex items-center justify-center hover:bg-white hover:text-red-500 transition-colors shadow-sm"
                          onClick={() => {
                            const isLiked = isInWishlist(i + 1);
                            isLiked ? removeFromWishlist(i + 1) : addToWishlist({id: i + 1, name: p.name, price: p.price, image: p.img});
                          }}
                        >
                           <Heart size={16} className={`transition-colors drop-shadow-md ${isInWishlist(i+1) ? 'fill-red-500 text-red-500' : ''}`} />
                        </button>
                     </div>
                     
                     {/* Buttons BELOW Image */}
                     <div className="p-3 flex flex-col gap-2 z-20 bg-[#F5F2EC] dark:bg-zinc-950/50">
                        <div className="grid grid-cols-2 gap-2">
                          <button className="flex items-center justify-center gap-1.5 bg-transparent border border-[#263627] hover:bg-[#263627] text-[#263627] hover:text-white dark:border-[#987A5B] dark:text-[#987A5B] dark:hover:bg-[#987A5B] dark:hover:text-[#263627] px-2 py-2.5 rounded-xl text-xs font-bold transition-colors w-full shadow-sm">
                             <ShoppingCart size={16} /> {language === 'ar' ? 'طلب' : 'Order'}
                          </button>
                          <a 
                            href={`https://wa.me/?text=I'm interested in buying ${p.name}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-1.5 bg-[#25D366] hover:bg-[#1DA851] text-white px-2 py-2.5 rounded-xl text-xs font-bold transition-colors shadow-sm w-full"
                          >
                            <MessageCircle size={16} /> {language === 'ar' ? 'واتساب' : 'WhatsApp'}
                          </a>
                        </div>
                     </div>
                  </div>
               ))}
            </div>
            <button className={`w-10 h-10 rounded-full bg-[#263627] text-white flex items-center justify-center flex-shrink-0 z-10 shadow-md ${isRtl ? '-mr-4' : '-ml-4'}`}>
              <IconLeft size={20} />
            </button>
          </div>
        </div>

        {/* Bottom Banner Section */}
        <div className="bg-[#263627] rounded-[2rem] p-8 md:p-12 mb-10 flex flex-col md:flex-row items-center justify-between shadow-xl gap-8">
           <div className="flex-1 text-center md:text-start border-b md:border-b-0 md:border-l border-white/20 pb-6 md:pb-0 md:pl-8">
             <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">{c.bannerTitle}</h2>
             <p className="text-white/80">{c.bannerSub}</p>
             <div className="flex items-center justify-center md:justify-start gap-4 mt-6 text-[#987A5B]">
               <Instagram size={24} className="hover:text-white cursor-pointer transition-colors" />
               <MessageCircle size={24} className="hover:text-white cursor-pointer transition-colors" />
               <Sparkles size={24} className="hover:text-white cursor-pointer transition-colors" />
             </div>
           </div>
           
           <div className="flex-[2] grid grid-cols-2 md:grid-cols-4 gap-6 text-[#987A5B]">
              <div className="flex flex-col items-center text-center gap-3">
                 <MessageCircle size={36} strokeWidth={1.5} className="opacity-90" />
                 <span className="text-sm font-semibold max-w-[100px] leading-tight mt-2 text-white">{c.trust4}</span>
              </div>
              <div className="flex flex-col items-center text-center gap-3">
                 <Package size={36} strokeWidth={1.5} className="opacity-90" />
                 <span className="text-sm font-semibold max-w-[100px] leading-tight mt-2 text-white">{c.trust3}</span>
              </div>
              <div className="flex flex-col items-center text-center gap-3">
                 <PenTool size={36} strokeWidth={1.5} className="opacity-90" />
                 <span className="text-sm font-semibold max-w-[100px] leading-tight mt-2 text-white">{c.trust2}</span>
              </div>
              <div className="flex flex-col items-center text-center gap-3">
                 <ShieldCheck size={36} strokeWidth={1.5} className="opacity-90" />
                 <span className="text-sm font-semibold max-w-[100px] leading-tight mt-2 text-white">{c.trust1}</span>
              </div>
           </div>
        </div>
        
      </div>
    </div>
  );
}


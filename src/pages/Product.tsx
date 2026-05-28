import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight, ChevronLeft, ShoppingBag, Zap, Minus, Plus, Truck, Package, MessageCircle, Instagram, Heart, ShoppingCart } from 'lucide-react';
import { useLanguage } from '../i18n';
import { useWishlist } from '../contexts/WishlistContext';

export function Product() {
  const { id } = useParams();
  const { isRtl, language } = useLanguage();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const IconBack = isRtl ? ChevronRight : ChevronLeft;
  const IconForward = isRtl ? ChevronLeft : ChevronRight;

  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('large');
  const [selectedFlower, setSelectedFlower] = useState('white');
  const [customText, setCustomText] = useState('');

  // Mock product data to match the image design
  const product = {
    name: 'تصميم أكريليك ترحيبي',
    price: 250,
    currency: 'ر.س',
    badge: 'الأكثر مبيعاً',
    description: 'لوحة أكريليك شفافة بتصميم أنيق مع قاعدة خشبية ولمسات زهور طبيعية تضيف لمسة فاخرة لأي مناسبة مثل الاستقبال، الخطوبة، الأعراس، والفعاليات الخاصة.',
    images: [
      'https://images.unsplash.com/photo-1506806732259-39c2d02684ce?w=800&q=80',
      'https://images.unsplash.com/photo-1591886960571-74d43a9d4166?w=800&q=80',
      'https://images.unsplash.com/photo-1622396481328-9b1b78cdd9fd?w=800&q=80',
      'https://images.unsplash.com/photo-1582794543139-8ac9cb4f2343?w=800&q=80',
    ],
    sizes: [
      { id: 'small', label: 'صغير (20 سم)' },
      { id: 'medium', label: 'وسط (25 سم)' },
      { id: 'large', label: 'كبير (30 سم)' },
    ],
    flowers: [
      { id: 'green', label: 'أخضر', img: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=100&q=80' },
      { id: 'white', label: 'أبيض', img: 'https://images.unsplash.com/photo-1506806732259-39c2d02684ce?w=100&q=80' },
      { id: 'pink', label: 'وردي', img: 'https://images.unsplash.com/photo-1591886960571-74d43a9d4166?w=100&q=80' },
    ]
  };

  const similarProducts = [
    { name: 'تصميم أكريليك بالورد', price: '280', img: 'https://images.unsplash.com/photo-1622396481328-9b1b78cdd9fd?w=400&q=80' },
    { name: 'لوحة ترحيب مودرن', price: '230', img: 'https://images.unsplash.com/photo-1582794543139-8ac9cb4f2343?w=400&q=80' },
    { name: 'تصميم أسماء أكريليك', price: '260', img: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=400&q=80' },
    { name: 'هدايا مناسبات خاصة', price: '200', img: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=400&q=80' },
  ];

  const handleDecrease = () => setQuantity(prev => Math.max(1, prev - 1));
  const handleIncrease = () => setQuantity(prev => prev + 1);

  return (
    <div className="w-full min-h-screen bg-[#EAE3D9] dark:bg-zinc-950 text-[#263627] dark:text-gray-100 pb-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        
        {/* Breadcrumbs */}
        <nav className="flex items-center text-sm mb-6 text-[#263627]/70 dark:text-gray-400 gap-2">
          <Link to="/" className="hover:text-[#987A5B] dark:hover:text-[#D2B582] transition-colors">الرئيسية</Link>
          <IconForward size={14} />
          <Link to="/boutique" className="hover:text-[#987A5B] dark:hover:text-[#D2B582] transition-colors">جميع المنتجات</Link>
          <IconForward size={14} />
          <span className="text-[#263627] dark:text-white font-medium">{product.name}</span>
        </nav>

        {/* Product Container */}
        <div className="flex flex-col md:flex-row gap-8 lg:gap-12 mb-16">
          
          {/* Images Section */}
          <div className="w-full md:w-1/2 flex flex-col gap-4">
            {/* Main Image */}
            <div className="w-full aspect-[4/5] rounded-[2rem] overflow-hidden bg-white shadow-sm border border-[#263627]/5 flex-shrink-0 relative">
              <img 
                src={product.images[0]} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Thumbnails */}
            <div className="flex items-center justify-between gap-2 mt-2">
              <button className="w-8 h-8 rounded-full bg-white dark:bg-zinc-800 shadow flex items-center justify-center flex-shrink-0">
                <IconForward size={18} />
              </button>
              <div className="flex gap-2 lg:gap-3 overflow-x-auto w-full hide-scrollbar snap-x">
                {product.images.map((img, i) => (
                  <div key={i} className={`aspect-[4/5] w-20 lg:w-24 flex-shrink-0 rounded-xl overflow-hidden cursor-pointer border-2 transition-colors snap-center ${i === 0 ? 'border-[#987A5B] dark:border-[#D2B582]' : 'border-transparent opacity-70 hover:opacity-100'}`}>
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <button className="w-8 h-8 rounded-full bg-white dark:bg-zinc-800 shadow flex items-center justify-center flex-shrink-0">
                <IconBack size={18} />
              </button>
            </div>
          </div>

          {/* Details Section */}
          <div className="w-full md:w-1/2 flex flex-col">
            <div className="mb-4">
              <span className="inline-block bg-[#263627] text-[#D2B582] text-xs font-bold px-3 py-1 rounded-full mb-3">
                {product.badge}
              </span>
              <h1 className="text-3xl md:text-4xl font-bold mb-3">{product.name}</h1>
              <div className="text-3xl font-bold text-[#987A5B] dark:text-[#D2B582]">
                {product.price} <span className="text-xl font-normal">{product.currency}</span>
              </div>
            </div>

            <p className="text-sm md:text-base leading-relaxed opacity-80 mb-8 border-b border-[#263627]/10 dark:border-white/10 pb-6">
              {product.description}
            </p>

            {/* Sizes */}
            <div className="mb-6">
              <h3 className="font-bold mb-3">المقاس</h3>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map(size => (
                  <button
                    key={size.id}
                    onClick={() => setSelectedSize(size.id)}
                    className={`px-5 py-2.5 rounded-full border text-sm transition-all focus:outline-none ${
                      selectedSize === size.id 
                        ? 'border-[#263627] bg-[#263627] text-white dark:bg-[#D2B582] dark:text-[#263627] dark:border-[#D2B582]' 
                        : 'border-[#263627]/20 text-[#263627] hover:border-[#263627]/50 dark:border-white/20 dark:text-white dark:hover:border-white/50'
                    }`}
                  >
                    {size.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Text */}
            <div className="mb-6">
              <div className="flex justify-between items-end mb-3">
                <h3 className="font-bold">التخصيص (الكتابة على الأكريليك)</h3>
                <span className="text-xs opacity-50">{customText.length}/50</span>
              </div>
              <input 
                type="text" 
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                maxLength={50}
                placeholder="اكتب النص الذي ترغب به..."
                className="w-full bg-white dark:bg-zinc-900 border border-[#263627]/10 dark:border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#987A5B]/50"
              />
            </div>

            {/* Flower Type */}
            <div className="mb-8">
              <h3 className="font-bold mb-3">نوع تنسيق الزهور</h3>
              <div className="flex gap-4">
                {product.flowers.map(flower => (
                  <div 
                    key={flower.id} 
                    onClick={() => setSelectedFlower(flower.id)}
                    className="flex flex-col items-center gap-2 cursor-pointer group"
                  >
                    <div className={`w-16 h-16 rounded-full overflow-hidden border-2 transition-all group-hover:scale-105 ${
                      selectedFlower === flower.id 
                        ? 'border-[#987A5B] dark:border-[#D2B582] p-1' 
                        : 'border-transparent'
                    }`}>
                      <img src={flower.img} alt={flower.label} className="w-full h-full object-cover rounded-full" />
                    </div>
                    <span className={`text-sm ${selectedFlower === flower.id ? 'font-bold' : 'opacity-70'}`}>
                      {flower.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mb-4">
              {/* Quantity */}
              <div className="flex items-center bg-white dark:bg-zinc-900 border border-[#263627]/10 dark:border-white/10 rounded-xl w-32 justify-between px-2">
                <button onClick={handleDecrease} className="w-8 h-8 flex items-center justify-center opacity-70 hover:opacity-100"><Minus size={16} /></button>
                <span className="font-bold">{quantity}</span>
                <button onClick={handleIncrease} className="w-8 h-8 flex items-center justify-center opacity-70 hover:opacity-100"><Plus size={16} /></button>
              </div>
              
              {/* Add to Cart */}
              <button className="flex-1 bg-[#263627] hover:bg-[#102a20] dark:bg-zinc-800 dark:hover:bg-zinc-700 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-colors shadow-sm">
                <ShoppingBag size={18} />
                أضف إلى السلة
              </button>
            </div>

            <button className="w-full border border-[#263627] text-[#263627] dark:border-[#D2B582] dark:text-[#D2B582] hover:bg-[#263627]/5 dark:hover:bg-[#D2B582]/10 py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors mb-4">
              <Zap size={18} />
              اطلب الآن
            </button>
            <a 
              href={`https://wa.me/?text=مرحباً، أود طلب ${product.name}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#25D366] hover:bg-[#1DA851] text-white py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors mb-8 shadow-sm"
            >
              <MessageCircle size={18} />
              مواصلة الطلب عبر وتساب
            </a>
            
          </div>
        </div>

        {/* Features / Info Boxes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          <div className="bg-[#F5F2EC] dark:bg-zinc-900/50 rounded-2xl p-6 flex flex-col justify-center items-center text-center">
            <h3 className="font-bold text-lg mb-4 text-[#263627] dark:text-white">صممها بطريقتك</h3>
            <p className="text-sm opacity-80 mb-6 font-medium max-w-[250px]">
              أضف لمستك الخاصة باختيار النص، نوع الزهور والمقاس المناسب لمناسبتك.
            </p>
            <div className="flex justify-center gap-8 text-sm font-semibold opacity-90">
              <div className="flex flex-col items-center gap-2">
                <span className="w-12 h-12 flex items-center justify-center rounded-full border border-[#263627]/20 text-[#263627] dark:border-white/20 dark:text-white"><Zap size={20} /></span>
                اختيار المقاس
              </div>
              <div className="flex flex-col items-center gap-2">
                 <span className="w-12 h-12 flex items-center justify-center rounded-full border border-[#263627]/20 text-[#263627] dark:border-white/20 dark:text-white"><MessageCircle size={20} /></span>
                 اختيار الزهور
              </div>
              <div className="flex flex-col items-center gap-2">
                 <span className="w-12 h-12 flex items-center justify-center rounded-full border border-[#263627]/20 text-[#263627] dark:border-white/20 dark:text-white"><span className="text-lg font-serif italic">ƒ</span></span>
                 نص مخصص
              </div>
            </div>
          </div>

          <div className="bg-[#F5F2EC] dark:bg-zinc-900/50 rounded-2xl p-6 xl:px-12 flex flex-col justify-center">
            <h3 className="font-bold text-lg mb-6 text-[#263627] dark:text-white text-center">تفاصيل المنتج</h3>
            <div className="space-y-4 text-sm font-medium">
              <div className="flex justify-between items-center pb-3 border-b border-[#263627]/10 dark:border-white/10">
                <span className="text-[#987A5B] dark:text-[#D2B582]">المادة:</span>
                <span className="text-end">أكريليك شفاف عالي الجودة</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-[#263627]/10 dark:border-white/10">
                <span className="text-[#987A5B] dark:text-[#D2B582]">القاعدة:</span>
                <span className="text-end">خشبية طبيعية</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-[#263627]/10 dark:border-white/10">
                <span className="text-[#987A5B] dark:text-[#D2B582]">الزينة:</span>
                <span className="text-end">زهور طبيعية مختارة بعناية</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-[#263627]/10 dark:border-white/10">
                <span className="text-[#987A5B] dark:text-[#D2B582]">الاستخدام:</span>
                <span className="text-end">مناسب للمناسبات والاستقبال والديكور</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#987A5B] dark:text-[#D2B582]">مدة التحضير:</span>
                <span className="text-end">من 1 الى 3 أيام عمل</span>
              </div>
            </div>
          </div>
        </div>

        {/* Badges Ribbon */}
        <div className="flex py-6 border-y border-[#263627]/10 dark:border-white/10 mb-16 overflow-x-auto hide-scrollbar">
          <div className="flex min-w-max w-full justify-between gap-10 px-4 items-center divide-x divide-transparent md:divide-[#263627]/10 rtl:divide-x-reverse">
             <div className="flex items-center gap-3 justify-center min-w-[200px]">
               <Truck size={28} className="opacity-80" strokeWidth={1.5} />
               <div>
                  <h4 className="font-bold text-sm">شحن سريع</h4>
                  <p className="text-xs opacity-70">إلى جميع مناطق المملكة</p>
               </div>
             </div>
             <div className="flex items-center gap-3 justify-center min-w-[200px]">
               <Package size={28} className="opacity-80" strokeWidth={1.5} />
               <div>
                  <h4 className="font-bold text-sm">تغليف راقي</h4>
                  <p className="text-xs opacity-70">نهتم بكل التفاصيل</p>
               </div>
             </div>
             <div className="flex items-center gap-3 justify-center min-w-[200px]">
               <span className="w-8 h-8 rounded-full border border-current flex items-center justify-center opacity-80"><Zap size={16} /></span>
               <div>
                  <h4 className="font-bold text-sm">مواد عالية الجودة</h4>
                  <p className="text-xs opacity-70">أكريليك شفاف وقوي</p>
               </div>
             </div>
             <div className="flex items-center gap-3 justify-center min-w-[200px]">
               <span className="w-8 h-8 rounded-full border border-current flex items-center justify-center opacity-80"><Zap size={16} /></span>
               <div>
                  <h4 className="font-bold text-sm">تصميم فريد</h4>
                  <p className="text-xs opacity-70">تصميم خاص لكل طلب</p>
               </div>
             </div>
          </div>
        </div>

        {/* Similar Products Carousel */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-center mb-8 text-[#263627] dark:text-white">منتجات مشابهة</h2>
          <div className="flex items-center gap-4">
            <button className={`w-10 h-10 rounded-full bg-white dark:bg-zinc-800 shadow flex items-center justify-center flex-shrink-0 z-10 ${isRtl ? '-ml-4' : '-mr-4'}`}>
              <IconForward size={20} />
            </button>
            <div className="flex gap-4 overflow-x-auto hide-scrollbar scroll-smooth relative w-full snap-x">
              {similarProducts.map((p, i) => (
                <div key={i} className="min-w-[220px] md:min-w-[250px] bg-[#F5F2EC] dark:bg-zinc-900 rounded-[2rem] overflow-hidden shadow-sm group border border-[#263627]/5 dark:border-zinc-800 snap-start flex flex-col relative">
                   <div className="aspect-[3/4] relative bg-white dark:bg-zinc-800 overflow-hidden">
                      <Link to={`/product/${i + 1}`} className="absolute inset-0 z-0">
                         <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      </Link>
                      
                      {/* Gradient Overlay for Text Visibility */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none z-10"></div>
                      
                      {/* Content ON Image */}
                      <div className="absolute bottom-0 left-0 right-0 p-4 z-20 flex flex-col gap-1 pointer-events-none text-center">
                         <Link to={`/product/${i + 1}`} className="pointer-events-auto block mb-1">
                            <h3 className="font-bold text-white leading-tight drop-shadow-md text-base md:text-lg line-clamp-1">{p.name}</h3>
                         </Link>
                         
                         {/* Stars Rating */}
                         <div className="flex items-center justify-center gap-1 text-[#FFD700] mb-1">
                            {[...Array(5)].map((_, idx) => (
                               <svg key={idx} className={`w-3 h-3 ${idx < 4 ? 'fill-current' : 'text-white/30 fill-current'}`} viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                            ))}
                            <span className="text-white/80 text-[10px] mx-1 mt-0.5 font-medium">(4.0)</span>
                         </div>

                         <span className="font-bold text-lg text-white drop-shadow-md">
                            {p.price} <span className="text-xs font-normal text-white/80">ر.س</span>
                         </span>
                      </div>
                      
                      {/* Wishlist Button */}
                      <button 
                        className="absolute top-4 end-4 z-20 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white flex items-center justify-center hover:bg-white hover:text-red-500 transition-colors shadow-sm cursor-pointer pointer-events-auto"
                        onClick={(e) => {
                          e.preventDefault();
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
                           <ShoppingCart size={16} /> {isRtl ? 'طلب' : 'Order'}
                        </button>
                        <a 
                          href={`https://wa.me/?text=I'm interested in buying ${p.name}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-1.5 bg-[#25D366] hover:bg-[#1DA851] text-white px-2 py-2.5 rounded-xl text-xs font-bold transition-colors shadow-sm w-full"
                        >
                          <MessageCircle size={16} /> {isRtl ? 'واتساب' : 'WhatsApp'}
                        </a>
                      </div>
                   </div>
                </div>
              ))}
            </div>
            <button className={`w-10 h-10 rounded-full bg-[#263627] text-white flex items-center justify-center flex-shrink-0 shadow z-10 ${isRtl ? '-mr-4' : '-ml-4'}`}>
              <IconBack size={20} />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

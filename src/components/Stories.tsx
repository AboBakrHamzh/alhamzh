import React, { useState } from 'react';
import { useSettings } from '../contexts/SettingsContext';
import { useLanguage } from '../i18n';
import { X, ChevronRight, ChevronLeft } from 'lucide-react';

const allStories = [
  { id: 'trending', image: 'https://images.unsplash.com/photo-1598327105666-5b89351cb315?w=400&fit=crop', userKey: 'trendingProducts', products: [
    { id: 1, name: 'Wireless Headphones', price: '$299', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&fit=crop' },
    { id: 2, name: 'Smart Watch', price: '$199', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&fit=crop' }
  ]},
  { id: 'popular', image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&fit=crop', userKey: 'popularProducts', products: [
    { id: 3, name: 'Polaroid Camera', price: '$99', image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&fit=crop' },
    { id: 4, name: 'Classic Sunglasses', price: '$149', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&fit=crop' }
  ]},
  { id: 'featured', image: 'https://images.unsplash.com/photo-1572569533355-09cedf03ac39?w=400&fit=crop', userKey: 'featuredProducts', products: [
    { id: 5, name: 'Summer Hat', price: '$49', image: 'https://images.unsplash.com/photo-1572569533355-09cedf03ac39?w=400&fit=crop' },
    { id: 6, name: 'Leather Bag', price: '$129', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&fit=crop' }
  ]},
  { id: 'best', image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&fit=crop', userKey: 'bestProducts', products: [
    { id: 7, name: 'Mechanical Keyboard', price: '$159', image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=400&fit=crop' },
    { id: 8, name: 'Gaming Mouse', price: '$79', image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&fit=crop' }
  ]},
];

export function Stories() {
  const { showStories, activeStories } = useSettings();
  const { t, language } = useLanguage();
  const [selectedStory, setSelectedStory] = useState<typeof allStories[0] | null>(null);

  if (!showStories) return null;
  
  const visibleStories = allStories.filter(story => activeStories.includes(story.id));
  
  if (visibleStories.length === 0) return null;

  return (
    <>
      <div className="flex gap-4 mb-8 overflow-x-auto pb-4 custom-scrollbar">
        {visibleStories.map(story => (
          <div key={story.id} onClick={() => setSelectedStory(story)} className="cursor-pointer group flex-shrink-0">
            {/* Mobile layout */}
            <div className="flex md:hidden flex-col items-center gap-2">
              <div className="w-16 h-16 rounded-full p-[3px] bg-gradient-to-tr from-yellow-400 to-fuchsia-600">
                <div className="w-full h-full rounded-full border-2 border-white dark:border-zinc-950 overflow-hidden bg-white dark:bg-zinc-900">
                  <img src={story.image} alt={t(story.userKey as any)} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                </div>
              </div>
              <span className="text-xs font-medium text-gray-700 dark:text-gray-300 max-w-[70px] truncate text-center">{t(story.userKey as any)}</span>
            </div>

            {/* Desktop layout */}
            <div className="hidden md:flex items-center gap-3 p-1.5 pr-4 bg-gray-50 hover:bg-gray-100 dark:bg-zinc-800/50 dark:hover:bg-zinc-800 rounded-full border border-gray-100 dark:border-zinc-800 transition-colors">
              <div className="w-12 h-12 rounded-full p-[2px] bg-gradient-to-tr from-yellow-400 to-fuchsia-600 flex-shrink-0">
                <div className="w-full h-full rounded-full border-2 border-white dark:border-zinc-950 overflow-hidden bg-white dark:bg-zinc-900">
                  <img src={story.image} alt={t(story.userKey as any)} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                </div>
              </div>
              <div className="flex flex-col pe-2">
                <span className="text-sm font-bold text-gray-900 dark:text-white leading-tight mb-0.5">{t(story.userKey as any)}</span>
                <span className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">{t('viewAll')}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Story Popup Modal */}
      {selectedStory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedStory(null)}></div>
          <div className="relative bg-white dark:bg-zinc-900 w-full max-w-sm rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="absolute top-0 inset-x-0 p-4 flex justify-between items-start z-10 bg-gradient-to-b from-black/50 to-transparent">
               <div className="flex items-center gap-2">
                 <div className="w-8 h-8 rounded-full border border-white/50 overflow-hidden">
                   <img src={selectedStory.image} alt={t(selectedStory.userKey as any)} className="w-full h-full object-cover" />
                 </div>
                 <span className="text-white font-medium text-sm drop-shadow-md">{t(selectedStory.userKey as any)}</span>
               </div>
               <button onClick={() => setSelectedStory(null)} className="p-1 rounded-full bg-black/20 text-white hover:bg-black/40 backdrop-blur-md transition-colors">
                 <X size={20} />
               </button>
            </div>
            
            {/* Video/Image Background */}
            <div className="h-[400px] w-full bg-zinc-800">
              <img src={selectedStory.image} alt="Background" className="w-full h-full object-cover opacity-80" />
            </div>

            {/* Products Drawer */}
            <div className="bg-white dark:bg-zinc-900 p-5 rounded-t-3xl -mt-6 relative z-10 w-full">
               <div className="w-12 h-1.5 bg-gray-200 dark:bg-zinc-800 rounded-full mx-auto mb-4"></div>
               
               <div className="space-y-3 mb-5">
                 {selectedStory.products.map(product => (
                   <div key={product.id} className="flex gap-3 items-center p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-zinc-800/50 border border-transparent dark:border-zinc-800/30 transition-colors">
                     <div className="w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100 dark:bg-zinc-800">
                       <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                     </div>
                     <div className="flex-1 min-w-0">
                       <h4 className="text-sm font-semibold text-gray-900 dark:text-white truncate">{product.name}</h4>
                       <p className="text-sm font-bold text-gray-900 dark:text-gray-300">{product.price}</p>
                     </div>
                     <button className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-gray-900 dark:text-white text-xs font-semibold rounded-lg transition-colors">
                       + Add
                     </button>
                   </div>
                 ))}
               </div>
               
               <button className="w-full py-3 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-colors">
                 {t('viewAll')}
                 {language === 'ar' ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
               </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

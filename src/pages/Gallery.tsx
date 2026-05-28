import React from 'react';
import { useLanguage } from '../i18n';

export function Gallery() {
  const { t } = useLanguage();
  
  const images = [
    'https://images.unsplash.com/photo-1682687220742-aba13b6e50ba',
    'https://images.unsplash.com/photo-1682687982501-1e58f813fb26',
    'https://images.unsplash.com/photo-1682687220063-4742bd7fd538',
    'https://images.unsplash.com/photo-1682695796254-cf4a180373aa',
    'https://images.unsplash.com/photo-1682687221038-404670f09439',
    'https://images.unsplash.com/photo-1682695797221-a47265be7573',
  ];

  return (
    <div className="p-8 pt-2 max-w-[1600px] w-full mx-auto">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t('gallery')}</h2>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {images.map((img, i) => (
          <div key={i} className="aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden group cursor-pointer relative">
            <img src={`${img}?w=800&fit=crop`} alt="Gallery item" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
          </div>
        ))}
      </div>
    </div>
  );
}

import React from 'react';
import { useLanguage } from '../i18n';

export function Portfolio() {
  const { t } = useLanguage();
  
  const works = [
    { title: 'Brand Identity', category: 'Design', image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=800&fit=crop' },
    { title: 'Mobile App Profile', category: 'UI/UX', image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&fit=crop' },
    { title: 'Motion Graphics', category: 'Animation', image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&fit=crop' },
  ];

  return (
    <div className="p-8 pt-2 max-w-[1600px] w-full mx-auto">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t('portfolio')}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {works.map((work, i) => (
          <div key={i} className="group cursor-pointer">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden mb-4 relative">
              <img src={work.image} alt={work.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors">{work.title}</h3>
            <p className="text-gray-500 dark:text-gray-400">{work.category}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

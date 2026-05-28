import React from 'react';
import { useLanguage } from '../i18n';
import { ChevronRight, ChevronLeft } from 'lucide-react';

type ShortsVideo = {
  id: number;
  title: string;
  views: string;
  imageUrl: string;
};

type ShortsListProps = {
  videos: ShortsVideo[];
};

export function ShortsList({ videos }: ShortsListProps) {
  const { t, language } = useLanguage();

  return (
    <section className="mb-12 relative w-full overflow-hidden">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-red-500">
            <path d="M10 15l5-3-5-3v6z"/>
            <rect width="14" height="20" x="5" y="2" rx="2" ry="2"/>
          </svg>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">{t('shorts')}</h3>
        </div>
        <button className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white flex items-center gap-1 px-3 py-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors border border-gray-200 dark:border-zinc-800">
          {t('seeAll')} {language === 'ar' ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
        </button>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4 CustomScrollbar snap-x snap-mandatory hide-scrollbar">
        {videos.map((video) => (
          <div key={video.id} className="relative flex-none w-40 sm:w-48 aspect-[9/16] rounded-2xl overflow-hidden cursor-pointer group snap-start">
            <img 
              src={video.imageUrl} 
              alt={video.title} 
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none"></div>
            <div className="absolute bottom-3 start-3 end-3 flex flex-col gap-1">
              <h4 className="text-sm font-semibold text-white line-clamp-2 leading-tight">
                {video.title}
              </h4>
              <div className="text-xs text-gray-300 font-medium">
                {video.views}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

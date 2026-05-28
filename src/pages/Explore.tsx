import React from 'react';
import { VideoList } from '../components/VideoList';
import { trendingVideos, forYouVideos } from '../data';
import { useLanguage } from '../i18n';

export function Explore() {
  const { t } = useLanguage();
  return (
    <div className="p-8 pt-2 max-w-[1600px] w-full mx-auto">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t('explore')}</h2>
      <div className="flex gap-4 mb-8 overflow-x-auto pb-4 CustomScrollbar">
        {['Trending', 'Music', 'Gaming', 'News', 'Sports', 'Learning'].map((category) => (
          <button key={category} className="px-6 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-gray-900 dark:text-gray-100 font-medium whitespace-nowrap transition-colors">
            {category}
          </button>
        ))}
      </div>
      <VideoList title={t('trendingNow')} videos={trendingVideos} />
      <VideoList title={t('popularGaming')} videos={forYouVideos} />
    </div>
  );
}

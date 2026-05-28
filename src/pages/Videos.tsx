import React from 'react';
import { VideoList } from '../components/VideoList';
import { ShortsList } from '../components/ShortsList';
import { trendingVideos, forYouVideos, shortsVideos } from '../data';
import { useLanguage } from '../i18n';

export function Videos() {
  const { t } = useLanguage();
  return (
    <div className="p-8 pt-2 max-w-[1600px] w-full mx-auto">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t('videos')}</h2>
      <ShortsList videos={shortsVideos} />
      <VideoList title={t('recent')} videos={[...trendingVideos, ...forYouVideos]} />
    </div>
  );
}

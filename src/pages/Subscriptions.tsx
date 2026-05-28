import React from 'react';
import { VideoList } from '../components/VideoList';
import { forYouVideos, heroSideVideos } from '../data';
import { useLanguage } from '../i18n';

export function Subscriptions() {
  const { t } = useLanguage();
  return (
    <div className="p-8 pt-2 max-w-[1600px] w-full mx-auto">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t('latestSub')}</h2>
      
      <VideoList title={t('today')} videos={forYouVideos} />
      <VideoList title={t('yesterday')} videos={heroSideVideos.map(v => ({ ...v, verified: false, views: '1M views', time: '1 day ago', channel: v.channel }))} />
    </div>
  );
}

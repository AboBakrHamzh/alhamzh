import React from 'react';
import { VideoList } from '../components/VideoList';
import { forYouVideos, trendingVideos } from '../data';
import { useLanguage } from '../i18n';

export function Library({ title }: { title: string }) {
  const { t } = useLanguage();
  // Using exact string matching to map generic props to translation keys, since React Router sends `title="Library"`
  const translatedTitle = {
    'Library': t('library'),
    'History': t('history'),
    'Watch Later': t('watchLater'),
    'Liked Videos': t('likedVideos')
  }[title] || title;

  return (
    <div className="p-8 pt-2 max-w-[1600px] w-full mx-auto">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{translatedTitle}</h2>
      
      {title === 'Library' ? (
        <>
          <VideoList title={t('history')} videos={forYouVideos.slice(0, 4)} />
          <VideoList title={t('watchLater')} videos={trendingVideos.slice(0, 4)} />
        </>
      ) : (
        <VideoList title={t('recent')} videos={[...forYouVideos, ...trendingVideos]} />
      )}
    </div>
  );
}

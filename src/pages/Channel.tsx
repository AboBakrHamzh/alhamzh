import React from 'react';
import { useParams } from 'react-router-dom';
import { VideoList } from '../components/VideoList';
import { subscriptions, forYouVideos, trendingVideos } from '../data';
import { CheckCircleSolid } from '../components/Icons';
import { useLanguage } from '../i18n';

export function Channel() {
  const { id } = useParams();
  const sub = subscriptions.find(s => s.id.toString() === id) || subscriptions[0];
  const { t } = useLanguage();

  return (
    <div className="p-0">
      {/* Banner */}
      <div className="w-full h-48 md:h-64 object-cover bg-gray-200 dark:bg-zinc-800">
         <img src={`https://images.unsplash.com/photo-1616423640778-28d1b53229bd?auto=format&fit=crop&q=80&w=2000`} className="w-full h-full object-cover" alt="Banner" />
      </div>

      <div className="p-8 pt-6 max-w-[1600px] w-full mx-auto">
        <div className="flex flex-col md:flex-row md:items-center gap-6 mb-8">
          <img src={sub.avatar} alt={sub.name} className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover shadow-lg" />
          <div className="flex-1">
             <div className="flex items-center gap-2 mb-1">
               <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{sub.name}</h1>
               <CheckCircleSolid className="w-5 h-5 text-blue-500" />
             </div>
             <p className="text-gray-600 dark:text-gray-400 mb-3 flex items-center gap-2">
                 <span>@{(sub.name || 'user').toLowerCase().replace(/\s/g, '')}</span>
                 <span>•</span>
                 <span>1.2M {t('subscribers')}</span>
                 <span>•</span>
                 <span>150 videos</span>
             </p>
             <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xl line-clamp-2">
               Welcome to the official channel! We make awesome videos every week. Don't forget to like and subscribe!
             </p>
          </div>
          <button className="bg-black dark:bg-white text-white dark:text-black px-6 py-2.5 rounded-full font-semibold hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors w-fit md:min-w-[120px]">
             {t('subscribe')}
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-6 mb-6 border-b border-gray-200 dark:border-zinc-800">
           <button className="text-gray-900 dark:text-white font-medium border-b-2 border-black dark:border-white pb-3 px-1">{t('home')}</button>
           <button className="text-gray-500 dark:text-gray-400 font-medium hover:text-gray-900 dark:hover:text-white transition-colors pb-3 px-1">Videos</button>
           <button className="text-gray-500 dark:text-gray-400 font-medium hover:text-gray-900 dark:hover:text-white transition-colors pb-3 px-1">Playlists</button>
           <button className="text-gray-500 dark:text-gray-400 font-medium hover:text-gray-900 dark:hover:text-white transition-colors pb-3 px-1">Community</button>
        </div>

        <VideoList title={t('trendingNow')} videos={forYouVideos} />
        <VideoList title={t('popularGaming')} videos={trendingVideos} />
      </div>
    </div>
  );
}

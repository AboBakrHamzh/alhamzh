import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ThumbsUp, ThumbsDown, Share2, Download, MoreHorizontal } from 'lucide-react';
import { heroSideVideos, forYouVideos, trendingVideos } from '../data';
import { CheckCircleSolid } from '../components/Icons';
import { useLanguage } from '../i18n';

export function Watch() {
  const { id } = useParams();
  const { t } = useLanguage();
  
  // Try to find the video, or just use a default
  const allVideos = [...heroSideVideos, ...forYouVideos, ...trendingVideos] as any[];
  const video = allVideos.find(v => v.id.toString() === id) || allVideos[0];
  
  return (
    <div className="p-4 md:p-6 lg:p-8 pt-2 max-w-[1800px] w-full mx-auto">
      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* Main Content Area */}
        <div className="lg:w-[70%] xl:w-[75%]">
          {/* Video Player Placeholder */}
          <div className="w-full aspect-video bg-black rounded-2xl overflow-hidden relative">
            <img 
              src={video.imageUrl} 
              alt={video.title} 
              className="w-full h-full object-cover opacity-80"
            />
            {/* Fake Play button */}
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center cursor-pointer hover:bg-white/30 transition-colors">
                    <div className="w-4 h-4 ms-1 border-y-[10px] border-y-transparent border-s-[16px] border-s-white rtl:border-s-0 rtl:border-e-[16px] rtl:border-e-white rtl:ms-0 rtl:me-1"></div>
                </div>
            </div>
            {/* Fake Progress Bar */}
            <div className="absolute bottom-0 start-0 end-0 h-1 bg-white/20">
              <div className="h-full bg-red-600 w-1/3 relative">
                <div className="absolute end-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-red-600 rounded-full scale-0 hover:scale-100 transition-transform cursor-pointer"></div>
              </div>
            </div>
          </div>

          <h1 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mt-4 mb-2">
            {video.title}
          </h1>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            {/* Channel Info */}
            <div className="flex items-center gap-3">
              <img src={`https://i.pravatar.cc/150?u=${video.channel}`} alt={video.channel} className="w-10 h-10 rounded-full object-cover" />
              <div>
                <div className="flex items-center gap-1">
                  <span className="font-semibold text-gray-900 dark:text-white text-sm md:text-base">{video.channel}</span>
                  {video.verified && <CheckCircleSolid className="w-3.5 h-3.5 text-blue-500" />}
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400">1.2M subscribers</div>
              </div>
              <button className="ms-2 bg-black dark:bg-white text-white dark:text-black px-4 py-2 rounded-full text-sm font-semibold hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors">
                {t('subscribe')}
              </button>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 hide-scrollbar">
              <div className="flex bg-gray-100 dark:bg-zinc-800 rounded-full">
                <button className="flex items-center gap-2 px-4 py-2 hover:bg-gray-200 dark:hover:bg-zinc-700 transition-colors rounded-s-full border-e border-gray-200 dark:border-zinc-700 font-medium text-sm text-gray-900 dark:text-white">
                  <ThumbsUp size={18} /> 45K
                </button>
                <button className="px-4 py-2 hover:bg-gray-200 dark:hover:bg-zinc-700 transition-colors rounded-e-full text-gray-900 dark:text-white">
                  <ThumbsDown size={18} />
                </button>
              </div>
              
              <button className="flex items-center gap-2 bg-gray-100 dark:bg-zinc-800 hover:bg-gray-200 dark:hover:bg-zinc-700 text-gray-900 dark:text-white px-4 py-2 rounded-full font-medium text-sm transition-colors whitespace-nowrap">
                <Share2 size={18} /> {t('share')}
              </button>
              
              <button className="hidden sm:flex items-center gap-2 bg-gray-100 dark:bg-zinc-800 hover:bg-gray-200 dark:hover:bg-zinc-700 text-gray-900 dark:text-white px-4 py-2 rounded-full font-medium text-sm transition-colors whitespace-nowrap">
                <Download size={18} /> {t('download')}
              </button>

              <button className="p-2 bg-gray-100 dark:bg-zinc-800 hover:bg-gray-200 dark:hover:bg-zinc-700 text-gray-900 dark:text-white rounded-full transition-colors flex-shrink-0">
                <MoreHorizontal size={18} />
              </button>
            </div>
          </div>

          {/* Description */}
          <div className="bg-gray-100 dark:bg-zinc-800/60 rounded-xl p-4 text-sm">
            <div className="font-semibold text-gray-900 dark:text-white mb-1">
              {video.views} • {video.time}
            </div>
            <p className="text-gray-700 dark:text-gray-300">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <button className="mt-2 text-gray-900 dark:text-white font-medium hover:underline">{t('showMore')}</button>
          </div>
          
          <div className="mt-6 mb-8 text-lg font-bold text-gray-900 dark:text-white">
            1,200 {t('comments')}
          </div>
        </div>

        {/* Sidebar Recommended */}
        <div className="lg:w-[30%] xl:w-[25%] flex flex-col gap-4">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{t('upNext')}</h3>
          {allVideos.filter(v => v.id.toString() !== id).map((v, i) => (
            <Link to={`/watch/${v.id}`} key={i} className="flex gap-3 group cursor-pointer">
               <div className="relative w-40 h-24 flex-shrink-0 rounded-xl overflow-hidden aspect-video">
                  <img src={v.imageUrl || v.avatar} alt={v.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute bottom-1 end-1 bg-black/80 backdrop-blur-sm text-white text-[10px] font-medium px-1.5 py-0.5 rounded-md">
                    {v.duration || "10:00"}
                  </div>
               </div>
               <div className="flex flex-col py-0.5">
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white line-clamp-2 leading-tight mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {v.title || `Recommended Video ${i}`}
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{v.channel || v.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{v.views || "100K views"} • {v.time || "1 day ago"}</p>
               </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

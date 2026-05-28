import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { CheckCircleSolid } from './Icons';
import { useLanguage } from '../i18n';

type Video = {
  id: number;
  title: string;
  channel: string;
  verified?: boolean;
  views: string;
  time: string;
  duration: string;
  imageUrl: string;
};

type VideoListProps = {
  title: string;
  videos: Video[];
  showNavigationButtons?: boolean;
};

export function VideoList({ title, videos, showNavigationButtons }: VideoListProps) {
  const { t, language } = useLanguage();
  return (
    <section className="mb-12 relative">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white">{title}</h3>
        <button className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white flex items-center gap-1 px-3 py-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors border border-gray-200 dark:border-zinc-800">
          {t('seeAll')} {language === 'ar' ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
        </button>
      </div>

      <div className="relative group/list">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {videos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>

        {/* Right Navigation Button (Floating mock, visible on hover if it was a carousel) */}
        {showNavigationButtons && (
          <button className="absolute -end-5 top-[35%] bg-white dark:bg-zinc-800 shadow-xl dark:shadow-black/50 border border-gray-100 dark:border-zinc-700 w-10 h-10 rounded-full flex items-center justify-center text-gray-900 dark:text-white md:opacity-0 group-hover/list:opacity-100 transition-opacity hover:scale-105 z-10 hidden lg:flex">
            {language === 'ar' ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
          </button>
        )}
      </div>
    </section>
  );
}

const VideoCard: React.FC<{ video: Video }> = ({ video }) => {
  return (
    <Link to={`/watch/${video.id}`} className="flex flex-col gap-3 group cursor-pointer">
      <div className="relative aspect-video rounded-2xl overflow-hidden">
        <img 
          src={video.imageUrl} 
          alt={video.title} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" 
        />
        <div className="absolute bottom-2 end-2 bg-black/80 backdrop-blur-sm text-white text-xs font-medium px-2 py-1 rounded-md">
          {video.duration}
        </div>
      </div>
      
      <div>
        <h4 className="text-base font-semibold text-gray-900 dark:text-white line-clamp-2 leading-tight mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {video.title}
        </h4>
        <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400 mt-1">
          <span>{video.channel}</span>
          {video.verified && <CheckCircleSolid className="w-3.5 h-3.5 text-blue-500 opacity-90" />}
        </div>
        <div className="text-sm text-gray-400 dark:text-gray-500 mt-0.5">
          {video.views} • {video.time}
        </div>
      </div>
    </Link>
  );
}

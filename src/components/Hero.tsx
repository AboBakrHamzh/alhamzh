import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';
import { featuredVideos, heroSideVideos } from '../data';
import { AppleIcon } from './Icons';
import { useLanguage } from '../i18n';

export function HeroSection() {
  const { t } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-advance slides every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredVideos.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const featuredVideo = featuredVideos[currentSlide];

  return (
    <section className="mb-12">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Main Featured Video Area */}
        <div className="lg:col-span-3 bg-gray-50/80 dark:bg-zinc-900/40 rounded-[2rem] overflow-hidden flex flex-col md:flex-row relative transition-all duration-500">
          
          {/* Left Text Content */}
          <div className="p-10 md:p-12 flex-1 flex flex-col justify-center min-w-[40%] z-10 transition-opacity duration-300" key={featuredVideo.id}>
            <div className="flex items-center gap-2 mb-4 text-gray-500 dark:text-gray-400">
              <AppleIcon className="w-4 h-4" />
              <span className="text-sm font-medium tracking-wide uppercase">{featuredVideo.badge}</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 leading-tight">
              {featuredVideo.title.split(' ').slice(0, 2).join(' ')}<br />
              {featuredVideo.title.split(' ').slice(2).join(' ')}
            </h2>
            
            <p className="text-gray-500 dark:text-gray-400 text-lg mb-8 max-w-sm">
              {featuredVideo.description}
            </p>
            
            <Link to="/watch/100" className="flex items-center gap-2 bg-white dark:bg-zinc-800 hover:bg-gray-100 dark:hover:bg-zinc-700 text-gray-900 dark:text-white px-6 py-3 rounded-full font-semibold w-fit transition-colors shadow-sm self-start shadow-black/5 dark:shadow-none border border-gray-100 dark:border-zinc-700">
              <Play fill="currentColor" size={18} />
              {t('playVideo')}
            </Link>
          </div>

          {/* Right Image Content */}
          <div className="flex-1 relative aspect-video md:aspect-auto">
            {featuredVideos.map((video, idx) => (
              <img 
                key={video.id}
                src={video.imageUrl} 
                alt={video.title} 
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 rounded-e-3xl rtl:rounded-e-none rtl:rounded-s-3xl md:rounded-3xl ${currentSlide === idx ? 'opacity-100' : 'opacity-0'}`}
              />
            ))}
            
            {/* Image Overlay logic for mobile spacing or internal padding could go here */}
            <div className="absolute inset-0 ring-1 ring-inset ring-black/10 dark:ring-white/10 rounded-e-3xl rtl:rounded-e-none rtl:rounded-s-3xl md:rounded-3xl pointer-events-none"></div>
            
            {/* Pagination Dots over image */}
            <div className="absolute bottom-6 start-6 flex gap-2 z-20">
              {featuredVideos.map((_, idx) => (
                <button 
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`w-2 h-2 rounded-full transition-all shadow cursor-pointer ${currentSlide === idx ? 'bg-white opacity-100 w-4' : 'bg-white/50 hover:bg-white/80'}`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
          
        </div>

        {/* Right Side Video List */}
        <div className="lg:col-span-1 flex flex-col gap-4">
          {heroSideVideos.map((video) => (
            <Link to={`/watch/${video.id}`} key={video.id} className="flex gap-4 group cursor-pointer bg-white dark:bg-zinc-950 hover:bg-gray-50 dark:hover:bg-zinc-900 p-2.5 rounded-2xl transition-colors border border-transparent dark:border-zinc-800/50 hover:border-gray-100 dark:hover:border-zinc-800">
              <div className="relative w-32 h-20 flex-shrink-0 rounded-xl overflow-hidden">
                <img src={video.imageUrl} alt={video.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute bottom-1 end-1 bg-black/80 backdrop-blur-sm text-white text-[10px] font-medium px-1.5 py-0.5 rounded-md">
                  {video.duration}
                </div>
              </div>
              <div className="flex flex-col justify-center overflow-hidden py-1">
                <h4 className="text-sm font-semibold text-gray-900 dark:text-white line-clamp-2 leading-tight mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {video.title}
                </h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{video.channel}</p>
                <div className="text-[11px] text-gray-400 dark:text-gray-500 truncate mt-0.5">
                  {video.duration}
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}

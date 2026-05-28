import React from 'react';
import { useLanguage } from '../i18n';

export function Blog() {
  const { t } = useLanguage();
  
  const posts = [
    { title: 'The Future of Web Development', date: '15 Oct, 2024', image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500&fit=crop', desc: 'An exploration into upcoming trends...' },
    { title: 'Top 10 Design Trends in 2024', date: '21 Sep, 2024', image: 'https://images.unsplash.com/photo-1541462608143-67571c6738dd?w=500&fit=crop', desc: 'Explore the latest design trends that are shaping the industry.' },
    { title: 'Why UX is Critical', date: '05 Aug, 2024', image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=500&fit=crop', desc: 'Understanding user experience.' },
  ];

  return (
    <div className="p-8 pt-2 max-w-[1600px] w-full mx-auto">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t('blog')}</h2>
      <div className="flex flex-col gap-6 max-w-4xl">
        {posts.map((post, i) => (
          <div key={i} className="flex flex-col sm:flex-row gap-6 bg-white dark:bg-zinc-900/50 rounded-3xl p-4 md:p-6 border border-gray-100 dark:border-zinc-800 hover:shadow-lg dark:hover:shadow-black/50 transition-all group cursor-pointer">
            <div className="w-full sm:w-64 md:w-72 aspect-video sm:aspect-[4/3] rounded-2xl overflow-hidden flex-shrink-0 relative">
               <img src={post.image} alt={post.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="flex flex-col justify-center py-2">
              <span className="text-sm font-semibold tracking-wide text-blue-600 dark:text-blue-400 mb-3">{post.date}</span>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-tight">{post.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">{post.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

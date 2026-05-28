import React from 'react';
import { useLanguage } from '../i18n';
import { FolderGit2 } from 'lucide-react';

export function Projects() {
  const { t } = useLanguage();
  
  const projects = [
    { title: 'E-Commerce Platform', desc: 'A full-stack shopping platform built with React and Node.js', tech: ['React', 'Node.js', 'MongoDB'] },
    { title: 'Chat Application', desc: 'Real-time messaging application using WebSockets', tech: ['Socket.io', 'Express', 'Tailwind'] },
    { title: 'AI Code Assistant', desc: 'An intelligent assistant for developers', tech: ['OpenAI API', 'TypeScript', 'Next.js'] },
  ];

  return (
    <div className="p-8 pt-2 max-w-[1600px] w-full mx-auto">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t('projects')}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((proj, i) => (
          <div key={i} className="bg-gray-50 dark:bg-zinc-900/50 p-6 rounded-3xl border border-gray-100 dark:border-zinc-800 hover:border-blue-500 dark:hover:border-blue-500 transition-colors flex flex-col h-full cursor-pointer group">
            <div className="bg-blue-100 dark:bg-blue-900/30 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
               <FolderGit2 className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{proj.title}</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-8 flex-1 leading-relaxed">{proj.desc}</p>
            <div className="flex flex-wrap gap-2 mt-auto">
              {proj.tech.map(t => (
                <span key={t} className="px-3 py-1.5 bg-white dark:bg-zinc-800 text-xs font-semibold rounded-full text-gray-700 dark:text-gray-300 shadow-sm border border-gray-100 dark:border-zinc-700">
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

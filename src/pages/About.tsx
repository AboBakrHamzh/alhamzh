import React from 'react';
import { useLanguage } from '../i18n';
import { Mail, Github, Briefcase, MapPin, Calendar, Heart } from 'lucide-react';

export function About() {
  const { t } = useLanguage();

  return (
    <div className="p-8 pt-2 max-w-[1600px] w-full mx-auto text-gray-900 dark:text-white overflow-hidden pb-10">
      <div className="bg-gray-50 dark:bg-zinc-900/40 rounded-[2.5rem] p-8 md:p-12 lg:p-16 border border-gray-100 dark:border-zinc-800 relative">
        {/* Background decorative blob */}
        <div className="absolute top-0 end-0 -me-32 -mt-32 w-[30rem] h-[30rem] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 start-0 -ms-32 -mb-32 w-[30rem] h-[30rem] bg-red-500/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center lg:items-start relative z-10">
          <div className="w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden border-8 border-white dark:border-zinc-800 shadow-2xl flex-shrink-0 relative ring-1 ring-gray-100 dark:ring-zinc-700">
            <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=800&fit=crop" alt="Profile" className="absolute inset-0 w-full h-full object-cover" />
          </div>
          
          <div className="flex-1 text-center lg:text-start flex flex-col justify-center max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
              Hello, I'm Alex.
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-10 leading-relaxed font-medium">
              I am a multidisciplinary creator, blending code, design, and video production to build engaging digital experiences. I love crafting interfaces that are intuitive and visually stunning.
            </p>
            
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 md:gap-6 mb-10 text-gray-700 dark:text-gray-300 font-medium">
              <div className="flex items-center gap-2.5 bg-white dark:bg-zinc-800 px-5 py-2.5 rounded-full shadow-sm border border-gray-100 dark:border-zinc-700"><Briefcase size={20} className="text-blue-500" /> Creator / Engineer</div>
              <div className="flex items-center gap-2.5 bg-white dark:bg-zinc-800 px-5 py-2.5 rounded-full shadow-sm border border-gray-100 dark:border-zinc-700"><MapPin size={20} className="text-red-500" /> Global</div>
              <div className="flex items-center gap-2.5 bg-white dark:bg-zinc-800 px-5 py-2.5 rounded-full shadow-sm border border-gray-100 dark:border-zinc-700"><Calendar size={20} className="text-green-500" /> 5+ Years Exp</div>
            </div>

            <div className="flex justify-center lg:justify-start gap-4">
              <SocialBtn icon={<Mail size={22} />} label="Email" />
              <SocialBtn icon={<Github size={22} />} label="GitHub" />
              <SocialBtn icon={<Heart size={22} />} label="Support" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SocialBtn({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <button className="w-14 h-14 bg-white dark:bg-zinc-800 rounded-full flex items-center justify-center text-gray-700 dark:text-gray-300 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all shadow-sm border border-gray-100 dark:border-zinc-700 transform hover:-translate-y-1" title={label}>
      {icon}
    </button>
  );
}

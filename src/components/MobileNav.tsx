import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, PlaySquare, ShoppingBag, Briefcase, User, Sparkles } from 'lucide-react';
import { useLanguage } from '../i18n';

export function MobileNav() {
  const { t } = useLanguage();

  return (
    <footer id="colophon" className="site-footer md:hidden fixed bottom-0 left-0 right-0 bg-[#263627]/90 dark:bg-zinc-950/80 backdrop-blur-md border-t border-white/10 dark:border-zinc-800 z-50 px-2 pb-[env(safe-area-inset-bottom)]">
      <nav className="flex items-center justify-around h-16" aria-label="Mobile Navigation">
        <NavItem to="/" icon={<Home size={22} />} label={t('home')} />
        <NavItem to="/boutique" icon={<Sparkles size={22} />} label={t('boutique')} />
        
        {/* Store Button (Middle) */}
        <div className="relative -top-5">
          <NavLink
            to="/store"
            className={({ isActive }) => `flex flex-col items-center justify-center w-14 h-14 rounded-full bg-[#987A5B] text-white shadow-lg hover:bg-[#866a4f] transition-colors ${isActive ? 'ring-4 ring-[#987A5B]/30' : ''}`}
          >
            <ShoppingBag size={24} />
          </NavLink>
        </div>

        <NavItem to="/projects" icon={<Briefcase size={22} />} label={t('projects')} />
        <NavItem to="/about" icon={<User size={22} />} label={t('about')} />
      </nav>
    </footer>
  );
}

function NavItem({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) {
  return (
    <NavLink 
      to={to} 
      className={({ isActive }) => `flex flex-col items-center justify-center w-16 h-full gap-1 transition-colors ${
        isActive 
          ? 'text-white' 
          : 'text-[#EAE3D9]/60 hover:text-white dark:text-gray-400 dark:hover:text-white'
      }`}
    >
      {({ isActive }) => (
        <>
          {icon}
          <span className="text-[10px] font-medium truncate w-full text-center">{label}</span>
        </>
      )}
    </NavLink>
  );
}

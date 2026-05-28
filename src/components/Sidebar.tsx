import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Home, Compass, LayoutGrid, Clock, Bookmark, Heart, ChevronDown, PlaySquare, Image, Briefcase, FolderGit2, ShoppingBag, BookOpen, User, ShoppingCart, Settings, Key, Sparkles } from 'lucide-react';
import { subscriptions } from '../data';
import { AppleIcon } from './Icons';
import { useLanguage } from '../i18n';
import { useSidebar } from '../contexts/SidebarContext';

export function Sidebar() {
  const { t } = useLanguage();
  const { isCollapsed } = useSidebar();
  
  return (
    <aside id="secondary" className={`widget-area flex-shrink-0 h-screen sticky top-0 overflow-y-auto hidden md:flex flex-col bg-[#263627] dark:bg-zinc-950 border-e border-[#263627] dark:border-zinc-800 CustomScrollbar transition-all duration-300 ${isCollapsed ? 'w-20' : 'w-64'}`}>
      
      {/* Brand */}
      <Link to="/" className={`p-6 pb-2 flex items-center gap-2 ${isCollapsed ? 'justify-center px-0' : ''}`}>
        <AppleIcon className="w-5 h-5 text-white" />
        {!isCollapsed && <span className="font-semibold text-lg tracking-tight text-white">Rennale</span>}
        {!isCollapsed && <span className="text-[10px] font-medium text-[#EAE3D9]/70 uppercase tracking-wider bg-white/10 dark:bg-zinc-800 px-1.5 py-0.5 rounded ms-1">{t('beta')}</span>}
      </Link>

      <div className={`py-3 ${isCollapsed ? 'px-2' : 'px-3'}`}>
        {/* Main Nav */}
        <nav className="space-y-1 mb-6">
          <NavItem to="/" icon={<Home size={20} />} label={t('home')} isCollapsed={isCollapsed} />
          <NavItem to="/boutique" icon={<Sparkles size={20} />} label={t('boutique')} isCollapsed={isCollapsed} />
          <NavItem to="/videos" icon={<PlaySquare size={20} />} label={t('videos')} isCollapsed={isCollapsed} />
          <NavItem to="/gallery" icon={<Image size={20} />} label={t('gallery')} isCollapsed={isCollapsed} />
        </nav>

        {/* Portfolio & Projects */}
        <div className="py-4 border-t border-white/10 dark:border-zinc-800">
           {!isCollapsed && <h3 className="px-3 text-sm font-semibold text-white/80 dark:text-gray-100 mb-3">{t('portfolio')}</h3>}
           <nav className="space-y-1">
             <NavItem to="/portfolio" icon={<Briefcase size={20} />} label={t('portfolio')} isCollapsed={isCollapsed} />
             <NavItem to="/projects" icon={<FolderGit2 size={20} />} label={t('projects')} isCollapsed={isCollapsed} />
           </nav>
        </div>
        
        {/* More */}
        <div className="py-4 border-t border-white/10 dark:border-zinc-800">
           {!isCollapsed && <h3 className="px-3 text-sm font-semibold text-white/80 dark:text-gray-100 mb-3">{t('more')}</h3>}
           <nav className="space-y-1">
             <NavItem to="/store" icon={<ShoppingBag size={20} />} label={t('store')} isCollapsed={isCollapsed} />
             <NavItem to="/cart" icon={<ShoppingCart size={20} />} label={t('cart')} isCollapsed={isCollapsed} />
             <NavItem to="/my-account" icon={<User size={20} />} label={t('myAccount')} isCollapsed={isCollapsed} />
             <NavItem to="/dashboard" icon={<Settings size={20} />} label={t('dashboard')} isCollapsed={isCollapsed} />
             <NavItem to="/settings" icon={<Settings size={20} />} label={t('settings')} isCollapsed={isCollapsed} />
             <NavItem to="/blog" icon={<BookOpen size={20} />} label={t('blog')} isCollapsed={isCollapsed} />
             <NavItem to="/about" icon={<Key size={20} />} label={t('about')} isCollapsed={isCollapsed} />
           </nav>
        </div>

        {/* Subscriptions */}
        <div className={`py-4 border-t border-white/10 dark:border-zinc-800 ${isCollapsed ? 'hidden' : ''}`}>
          <h3 className="px-3 text-sm font-semibold text-white/80 dark:text-gray-100 mb-3">{t('subscriptions')}</h3>
          <ul className="space-y-1">
            {subscriptions.map(sub => (
              <li key={sub.id}>
                <Link to={`/channel/${sub.id}`} className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-white/5 dark:hover:bg-zinc-800/50 transition-colors group">
                  <img src={sub.avatar} alt={sub.name} className="w-6 h-6 rounded-full object-cover" />
                  <span className="text-sm text-[#EAE3D9] dark:text-gray-300 font-medium truncate flex-1">{sub.name}</span>
                  {sub.hasNew && <span className="w-1.5 h-1.5 rounded-full bg-[#987A5B] dark:bg-blue-400"></span>}
                </Link>
              </li>
            ))}
          </ul>
          <button className="flex items-center gap-3 px-3 py-2 mt-1 w-full text-start rounded-xl hover:bg-white/5 dark:hover:bg-zinc-800/50 transition-colors text-[#EAE3D9]/70 dark:text-gray-400">
            <ChevronDown size={18} />
            <span className="text-sm font-medium">{t('showMore')}</span>
          </button>
        </div>
      </div>
    </aside>
  );
}

function NavItem({ to, icon, label, isCollapsed }: { to: string; icon: React.ReactNode; label: string; isCollapsed?: boolean }) {
  return (
    <NavLink 
      to={to} 
      title={isCollapsed ? label : undefined}
      className={({ isActive }) => `flex items-center gap-4 py-2.5 rounded-2xl transition-colors ${
        isActive 
          ? 'bg-white/10 dark:bg-zinc-800 text-white font-medium' 
          : 'text-[#EAE3D9]/80 dark:text-gray-400 hover:bg-white/5 dark:hover:bg-zinc-800/50 font-medium'
      } ${isCollapsed ? 'justify-center px-0 mx-auto w-12 h-12' : 'px-3'}`}
    >
      {({ isActive }) => (
        <>
          <span className={isActive ? 'text-[#EAE3D9]' : ''}>{icon}</span>
          {!isCollapsed && <span className="text-sm">{label}</span>}
        </>
      )}
    </NavLink>
  );
}

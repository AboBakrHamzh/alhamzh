import React, { useState, useRef, useEffect } from 'react';
import { Search, Bell, Globe, User, LogOut, Settings, ShoppingCart, Menu, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ThemeToggle } from './ThemeToggle';
import { useLanguage } from '../i18n';
import { useSidebar } from '../contexts/SidebarContext';

export function Header() {
  const { language, setLanguage, t } = useLanguage();
  const { toggleSidebar } = useSidebar();
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      if (notifRef.current && !notifRef.current.contains(target)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(target)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header id="masthead" className="site-header sticky top-0 z-40 bg-[#263627] dark:bg-zinc-950/80 backdrop-blur-md pb-4 pt-6 px-8 flex items-center justify-between transition-colors duration-300">
      {/* Title */}
      <div className="flex items-center gap-4">
         <button onClick={toggleSidebar} className="p-2 rounded-full hover:bg-white/10 dark:hover:bg-zinc-800 hidden md:block text-white dark:text-gray-300">
           <Menu size={24} />
         </button>
         <h1 className="text-2xl font-bold text-white dark:text-white hidden md:block">Rennale</h1>
      </div>

      {/* Search Bar */}
      <div className="flex-1 max-w-xl mx-auto md:ms-24 md:me-auto">
        <div className="relative group">
          <input 
            type="text" 
            placeholder={t('searchPlaceholder')} 
            className="w-full bg-white/10 hover:bg-white/20 dark:bg-zinc-900 dark:hover:bg-zinc-800 transition-colors text-white dark:text-white text-sm rounded-full ps-5 pe-12 py-3 outline-none border border-transparent focus:border-white/20 dark:focus:border-zinc-700/50 placeholder:text-white/50"
          />
          <button className="absolute end-3 top-1/2 -translate-y-1/2 p-1.5 text-white/50 hover:text-white dark:hover:text-gray-300">
            <Search size={18} />
          </button>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        <button 
          onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
          className="p-2 rounded-full hover:bg-white/10 dark:hover:bg-zinc-800 transition-colors text-white dark:text-gray-300"
          title="Toggle Language"
        >
          <Globe size={20} />
          <span className="text-[10px] font-bold absolute ms-[-6px] mt-[10px] bg-red-500 rounded-sm text-white px-[2px]">{language.toUpperCase()}</span>
        </button>
        
        <ThemeToggle />
        
        {/* Cart */}
        <Link 
          to="/cart"
          className="relative p-2 rounded-full transition-colors hover:bg-white/10 dark:hover:bg-zinc-800 text-white dark:text-gray-300"
          title={t('cart')}
        >
          <ShoppingCart size={20} />
          <span className="absolute top-1 end-1 w-4 h-4 rounded-full bg-[#987A5B] text-[10px] text-white flex items-center justify-center font-bold border-2 border-[#263627] dark:border-zinc-950">2</span>
        </Link>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button 
            onClick={() => setNotifOpen(!notifOpen)}
            className={`relative p-2 rounded-full transition-colors ${notifOpen ? 'bg-white/10 dark:bg-zinc-800 text-white dark:text-white' : 'hover:bg-white/10 dark:hover:bg-zinc-800 text-white dark:text-gray-300'}`}
            title={t('notifications')}
          >
            <Bell size={20} />
            <span className="absolute top-2 end-2.5 w-2 h-2 rounded-full bg-red-500 border-2 border-[#263627] dark:border-zinc-950"></span>
          </button>
          
          {notifOpen && (
            <div className="absolute end-0 top-full mt-2 w-72 bg-white dark:bg-zinc-900 rounded-xl shadow-lg border border-gray-100 dark:border-zinc-800 z-50 overflow-hidden">
              <div className="p-4 border-b border-gray-100 dark:border-zinc-800 flex justify-between items-center">
                <h3 className="font-semibold text-gray-900 dark:text-white">{t('notifications')}</h3>
              </div>
              <div className="p-8 text-center text-gray-500 dark:text-gray-400 text-sm">
                {t('noNotifications')}
              </div>
            </div>
          )}
        </div>
        
        {/* Profile */}
        <div className="relative" ref={profileRef}>
          <button 
            onClick={() => setProfileOpen(!profileOpen)}
            className="ms-2 w-9 h-9 rounded-full overflow-hidden border border-gray-200 dark:border-zinc-800 flex-shrink-0 cursor-pointer"
            title={t('profile')}
          >
            <img src="https://i.pravatar.cc/150?img=11" alt="Profile" className="w-full h-full object-cover" />
          </button>
          
          {profileOpen && (
            <div className="absolute end-0 top-full mt-2 w-64 bg-white dark:bg-zinc-900 rounded-xl shadow-lg border border-gray-100 dark:border-zinc-800 z-50 overflow-hidden py-2">
              <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-100 dark:border-zinc-800 mb-2">
                <img src="https://i.pravatar.cc/150?img=11" alt="Profile" className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <div className="font-semibold text-gray-900 dark:text-white text-sm">Demo User</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">@demouser</div>
                </div>
              </div>
              <Link 
                to="/my-account"
                onClick={() => setProfileOpen(false)}
                className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-start hover:bg-gray-50 dark:hover:bg-zinc-800 text-gray-700 dark:text-gray-300"
              >
                <User size={18} /> {t('myAccount')}
              </Link>
              <Link 
                to="/settings"
                onClick={() => setProfileOpen(false)}
                className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-start hover:bg-gray-50 dark:hover:bg-zinc-800 text-gray-700 dark:text-gray-300"
              >
                <Settings size={18} /> {t('settings')}
              </Link>
              <Link 
                to="/boutique"
                onClick={() => setProfileOpen(false)}
                className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-start hover:bg-gray-50 dark:hover:bg-zinc-800 text-gray-700 dark:text-gray-300 border-t border-gray-100 dark:border-zinc-800"
              >
                <Sparkles size={18} /> {t('boutique')}
              </Link>
              <button 
                onClick={() => setProfileOpen(false)}
                className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-start hover:bg-gray-50 dark:hover:bg-zinc-800 text-red-600 dark:text-red-400 mt-2 border-t border-gray-100 dark:border-zinc-800"
              >
                <LogOut size={18} /> {t('signOut')}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

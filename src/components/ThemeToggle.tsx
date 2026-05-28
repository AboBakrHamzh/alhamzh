import React, { useState, useRef, useEffect } from 'react';
import { useTheme } from '../theme';
import { Moon, Sun, Monitor } from 'lucide-react';
import { useLanguage } from '../i18n';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`p-2 rounded-full transition-colors ${isOpen ? 'bg-gray-100 dark:bg-zinc-800 text-gray-900 dark:text-white' : 'hover:bg-gray-100 dark:hover:bg-zinc-800 text-gray-600 dark:text-gray-300'}`}
        title={t('settings')}
      >
        {theme === 'light' && <Sun size={20} />}
        {theme === 'dark' && <Moon size={20} />}
        {theme === 'oled' && <Moon size={20} fill="currentColor" />}
        {theme === 'system' && <Monitor size={20} />}
      </button>
      
      {isOpen && (
        <div className="absolute end-0 top-full mt-2 w-48 bg-white dark:bg-zinc-900 rounded-xl shadow-lg border border-gray-100 dark:border-zinc-800 z-50 overflow-hidden py-1">
          <button 
            onClick={() => { setTheme('light'); setIsOpen(false); }}
            className={`flex items-center gap-3 w-full px-4 py-2.5 text-sm text-start hover:bg-gray-50 dark:hover:bg-zinc-800 ${theme === 'light' ? 'text-blue-600 dark:text-blue-400 font-medium' : 'text-gray-700 dark:text-gray-300'}`}
          >
            <Sun size={16} /> {t('lightMode')}
          </button>
          <button 
            onClick={() => { setTheme('dark'); setIsOpen(false); }}
            className={`flex items-center gap-3 w-full px-4 py-2.5 text-sm text-start hover:bg-gray-50 dark:hover:bg-zinc-800 ${theme === 'dark' ? 'text-blue-600 dark:text-blue-400 font-medium' : 'text-gray-700 dark:text-gray-300'}`}
          >
            <Moon size={16} /> {t('darkMode')}
          </button>
          <button 
            onClick={() => { setTheme('oled'); setIsOpen(false); }}
            className={`flex items-center gap-3 w-full px-4 py-2.5 text-sm text-start hover:bg-gray-50 dark:hover:bg-zinc-800 ${theme === 'oled' ? 'text-blue-600 dark:text-blue-400 font-medium' : 'text-gray-700 dark:text-gray-300'}`}
          >
            <Moon size={16} fill="currentColor" /> {t('oledMode')}
          </button>
          <button 
            onClick={() => { setTheme('system'); setIsOpen(false); }}
            className={`flex items-center gap-3 w-full px-4 py-2.5 text-sm text-start hover:bg-gray-50 dark:hover:bg-zinc-800 ${theme === 'system' ? 'text-blue-600 dark:text-blue-400 font-medium' : 'text-gray-700 dark:text-gray-300'}`}
          >
            <Monitor size={16} /> {t('systemMode')}
          </button>
        </div>
      )}
    </div>
  );
}

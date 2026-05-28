import React, { useState } from 'react';
import { useLanguage } from '../i18n';
import { Settings as SettingsIcon, Globe, Palette, Bell, Shield, Database, Save, Check } from 'lucide-react';
import { useTheme } from '../theme';
import { useSettings } from '../contexts/SettingsContext';

export function Settings() {
  const { t, language, setLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { showStories, setShowStories, activeStories, setActiveStories } = useSettings();
  const [activeTab, setActiveTab] = useState('general');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const tabs = [
    { id: 'general', label: 'General', icon: <SettingsIcon size={20} /> },
    { id: 'appearance', label: 'Appearance', icon: <Palette size={20} /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell size={20} /> },
    { id: 'privacy', label: 'Privacy & Security', icon: <Shield size={20} /> },
    { id: 'advanced', label: 'Advanced', icon: <Database size={20} /> }
  ];

  return (
    <div className="p-8 pt-2 max-w-[1200px] w-full mx-auto font-sans">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{t('settings')}</h1>
        <p className="text-gray-500 dark:text-gray-400">Manage your site preferences and configuration</p>
      </header>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Navigation Sidebar */}
        <div className="w-full md:w-64 flex-shrink-0">
          <nav className="flex flex-row md:flex-col gap-1 overflow-x-auto pb-4 md:pb-0 custom-scrollbar">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors whitespace-nowrap text-start ${activeTab === tab.id ? 'bg-gray-900 text-white dark:bg-white dark:text-gray-900 font-medium shadow-sm' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-zinc-800 hover:text-gray-900 dark:hover:text-white'}`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Settings Content Area */}
        <div className="flex-1 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-3xl p-6 md:p-10 shadow-sm min-h-[500px]">
          {activeTab === 'general' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">General Settings</h2>
                <div className="space-y-5 max-w-2xl">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Site Title</label>
                    <input type="text" defaultValue="Mock Site Pro" className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Tagline</label>
                    <input type="text" defaultValue="Just another modern web application" className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Site Language</label>
                    <select 
                      value={language}
                      onChange={(e) => setLanguage(e.target.value as 'en' | 'ar')}
                      className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer"
                    >
                      <option value="en">English (US)</option>
                      <option value="ar">العربية (Arabic)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Contact Email</label>
                    <input type="email" defaultValue="admin@example.com" className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500" />
                  </div>
                  
                  <div className="pt-4 border-t border-gray-100 dark:border-zinc-800">
                    <ToggleRow 
                      title={t('showStories')} 
                      description={t('storiesDescription')} 
                      defaultChecked={showStories} 
                      onChange={(checked) => setShowStories(checked)} 
                    />
                    
                    {showStories && (
                      <div className="mt-4 ms-4 p-4 border border-gray-100 dark:border-zinc-800 rounded-xl bg-gray-50/50 dark:bg-zinc-900/50">
                        <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">{t('storyCategories')}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">{t('selectStoryCategories')}</p>
                        <div className="space-y-3">
                          {[
                            { id: 'trending', label: t('trendingProducts') },
                            { id: 'popular', label: t('popularProducts') },
                            { id: 'featured', label: t('featuredProducts') },
                            { id: 'best', label: t('bestProducts') }
                          ].map(category => (
                            <label key={category.id} className="flex items-center gap-3 cursor-pointer">
                              <input 
                                type="checkbox" 
                                checked={activeStories.includes(category.id)}
                                onChange={(e) => {
                                  if (e.target.checked) {
                                    setActiveStories([...activeStories, category.id]);
                                  } else {
                                    setActiveStories(activeStories.filter(id => id !== category.id));
                                  }
                                }}
                                className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-800"
                              />
                              <span className="text-sm text-gray-700 dark:text-gray-300">{category.label}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="pt-4 flex items-center justify-between border-t border-gray-100 dark:border-zinc-800">
                     <p className="text-sm text-gray-500 dark:text-gray-400">Timezone is currently set to UTC (Universal Time Coordinated).</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'appearance' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Appearance</h2>
                <div className="space-y-6 max-w-2xl">
                  <div>
                    <label className="block text-base font-semibold text-gray-900 dark:text-white mb-3">Theme Mode</label>
                    <div className="grid grid-cols-2 gap-4">
                      <button 
                        onClick={() => theme === 'dark' && toggleTheme()}
                        className={`p-4 border rounded-2xl flex flex-col items-center justify-center gap-3 transition-colors ${theme === 'light' ? 'border-gray-900 dark:border-white bg-gray-50 dark:bg-zinc-800/50' : 'border-gray-200 dark:border-zinc-800 hover:border-gray-300 dark:hover:border-zinc-700'}`}
                      >
                         <div className="w-16 h-12 bg-white rounded shadow-sm border border-gray-200 overflow-hidden flex flex-col">
                           <div className="h-3 bg-gray-100 border-b border-gray-200"></div>
                           <div className="flex-1 p-1"><div className="w-1/2 h-full bg-gray-50 rounded-sm"></div></div>
                         </div>
                         <span className="font-medium text-gray-900 dark:text-white">Light</span>
                      </button>
                      <button 
                         onClick={() => theme === 'light' && toggleTheme()}
                         className={`p-4 border rounded-2xl flex flex-col items-center justify-center gap-3 transition-colors ${theme === 'dark' ? 'border-gray-900 dark:border-white bg-gray-50 dark:bg-zinc-800/50' : 'border-gray-200 dark:border-zinc-800 hover:border-gray-300 dark:hover:border-zinc-700'}`}
                      >
                         <div className="w-16 h-12 bg-zinc-950 rounded shadow-sm border border-zinc-800 overflow-hidden flex flex-col">
                           <div className="h-3 bg-zinc-900 border-b border-zinc-800"></div>
                           <div className="flex-1 p-1"><div className="w-1/2 h-full bg-zinc-900 rounded-sm"></div></div>
                         </div>
                         <span className="font-medium text-gray-900 dark:text-white">Dark</span>
                      </button>
                    </div>
                  </div>
                  
                  <div className="pt-4">
                    <label className="block text-base font-semibold text-gray-900 dark:text-white mb-3">Primary Brand Color</label>
                    <div className="flex gap-3">
                       {['bg-blue-600', 'bg-red-500', 'bg-green-500', 'bg-purple-600', 'bg-orange-500', 'bg-gray-900', 'bg-pink-500'].map((color, idx) => (
                         <button key={idx} className={`w-10 h-10 rounded-full ${color} ring-2 ring-offset-2 ring-offset-white dark:ring-offset-zinc-900 ${idx === 0 ? 'ring-blue-600' : 'ring-transparent opacity-60 hover:opacity-100'} transition-all`}></button>
                       ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
               <div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Notification Preferences</h2>
                  <div className="space-y-4 max-w-2xl">
                     <ToggleRow title="Email Notifications" description="Receive updates and alerts via email" defaultChecked={true} />
                     <ToggleRow title="Order Updates" description="Get notified when order statuses change" defaultChecked={true} />
                     <ToggleRow title="New Comments" description="Notify me when someone comments on my posts" defaultChecked={false} />
                     <ToggleRow title="Marketing Emails" description="Receive special offers and promotional materials" defaultChecked={false} />
                     <ToggleRow title="Security Alerts" description="Important notifications about your account security" defaultChecked={true} />
                  </div>
               </div>
            </div>
          )}

          {activeTab === 'privacy' && (
             <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div>
                   <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Privacy & Security</h2>
                   <div className="space-y-6 max-w-2xl">
                      <div className="pb-6 border-b border-gray-100 dark:border-zinc-800">
                         <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-4">Account Security</h3>
                         <button className="bg-gray-100 hover:bg-gray-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-gray-900 dark:text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-colors">Change Password</button>
                         <button className="ms-3 bg-gray-100 hover:bg-gray-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-gray-900 dark:text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-colors">Enable Two-Factor Auth</button>
                      </div>
                      
                      <div>
                         <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-4">Data & Privacy</h3>
                         <div className="space-y-4">
                            <ToggleRow title="Public Profile" description="Allow others to see your user profile" defaultChecked={true} />
                            <ToggleRow title="Analytics Tracking" description="Help us improve by sharing anonymous usage data" defaultChecked={false} />
                            <ToggleRow title="Show Online Status" description="Let others see when you are active" defaultChecked={true} />
                         </div>
                      </div>
                   </div>
                </div>
             </div>
          )}

          {activeTab === 'advanced' && (
             <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div>
                   <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Advanced Settings</h2>
                   <div className="space-y-6 max-w-2xl">
                      <div>
                         <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-2">Danger Zone</h3>
                         <div className="p-5 border border-red-200 dark:border-red-900/50 bg-red-50/50 dark:bg-red-900/10 rounded-2xl">
                            <h4 className="font-semibold text-red-700 dark:text-red-400 mb-1">Clear Cache</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Removes all local cached data. This might slow down your next visit.</p>
                            <button className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-xl text-sm font-medium transition-colors">Clear Cache</button>
                         </div>
                      </div>
                      
                      <div className="p-5 border border-red-200 dark:border-red-900/50 bg-red-50/50 dark:bg-red-900/10 rounded-2xl mt-4">
                         <h4 className="font-semibold text-red-700 dark:text-red-400 mb-1">Delete Account</h4>
                         <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Permanently delete your account and all associated data. This action cannot be undone.</p>
                         <button className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-xl text-sm font-medium transition-colors">Delete Account</button>
                      </div>
                   </div>
                </div>
             </div>
          )}

          <div className="mt-10 pt-6 border-t border-gray-100 dark:border-zinc-800 flex items-center justify-between">
             <button 
               onClick={handleSave}
               className="bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center gap-2 px-8 py-3 rounded-xl font-semibold transition-colors min-w-[140px]"
             >
               {saved ? <><Check size={18} /> Saved</> : <><Save size={18} /> Save Changes</>}
             </button>
             
             {activeTab === 'general' && (
                <button className="text-gray-500 hover:text-gray-900 dark:hover:text-white font-medium text-sm transition-colors">Reset Defaults</button>
             )}
          </div>
        </div>
      </div>
    </div>
  );
}

function ToggleRow({ title, description, defaultChecked, onChange }: { title: string, description: string, defaultChecked: boolean, onChange?: (checked: boolean) => void }) {
  const [checked, setChecked] = useState(defaultChecked);
  
  const handleToggle = () => {
    const newChecked = !checked;
    setChecked(newChecked);
    if (onChange) onChange(newChecked);
  };

  return (
    <div className="flex items-start justify-between gap-4 py-3 border-b border-gray-50 dark:border-zinc-800/50 last:border-0">
      <div>
        <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-0.5">{title}</h4>
        <p className="text-xs text-gray-500 dark:text-gray-400">{description}</p>
      </div>
      <button 
        onClick={handleToggle}
        className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-zinc-900 ${checked ? 'bg-blue-600' : 'bg-gray-200 dark:bg-zinc-700'}`}
        role="switch"
        aria-checked={checked}
      >
        <span aria-hidden="true" className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${checked ? 'translate-x-5' : 'translate-x-0'}`} />
      </button>
    </div>
  );
}

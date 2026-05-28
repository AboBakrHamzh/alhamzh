import React, { useState } from 'react';
import { useLanguage } from '../i18n';
import { LayoutDashboard, Users, FileText, Settings, BarChart, ShoppingBag, MessageSquare, Image as ImageIcon, Paintbrush, Plug, Box } from 'lucide-react';

export function Dashboard() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('dashboard');

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: 'posts', label: 'Posts', icon: <FileText size={20} /> },
    { id: 'media', label: 'Media', icon: <ImageIcon size={20} /> },
    { id: 'pages', label: 'Pages', icon: <FileText size={20} /> },
    { id: 'comments', label: 'Comments', icon: <MessageSquare size={20} /> },
    { id: 'woocommerce', label: 'WooCommerce', icon: <ShoppingBag size={20} /> },
    { id: 'products', label: 'Products', icon: <Box size={20} /> },
    { id: 'appearance', label: 'Appearance', icon: <Paintbrush size={20} /> },
    { id: 'plugins', label: 'Plugins', icon: <Plug size={20} /> },
    { id: 'users', label: 'Users', icon: <Users size={20} /> },
    { id: 'settings', label: 'Settings', icon: <Settings size={20} /> },
  ];

  return (
    <div className="flex bg-gray-50 dark:bg-zinc-950 min-h-full">
      {/* WP-like Sidebar */}
      <div className="w-64 bg-[#1d2327] text-white flex-shrink-0 hidden lg:block overflow-y-auto min-h-[calc(100vh-80px)]">
        <ul className="py-2 text-sm">
          {menuItems.map(item => (
            <li key={item.id}>
              <button 
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 transition-colors ${activeTab === item.id ? 'bg-[#2271b1] text-white font-medium' : 'text-gray-300 hover:text-white hover:bg-[#2c3338]'}`}
              >
                <span className={activeTab === item.id ? 'text-white' : 'text-gray-400'}>{item.icon}</span>
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 p-6 md:p-8 font-sans overflow-x-hidden">
        {activeTab === 'dashboard' && (
          <>
            <header className="mb-8 flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-normal text-gray-900 dark:text-white mb-2">{t('dashboard')}</h1>
              </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="col-span-1 md:col-span-1 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 shadow-sm p-0 rounded-sm">
                 <h2 className="text-sm font-semibold text-gray-900 dark:text-white px-4 py-3 border-b border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 rounded-t-sm">At a Glance</h2>
                 <div className="p-4 space-y-2 text-sm text-gray-600 dark:text-gray-400">
                    <div className="flex items-center gap-2 hover:text-blue-600 cursor-pointer"><FileText size={16} /> 86 Posts</div>
                    <div className="flex items-center gap-2 hover:text-blue-600 cursor-pointer"><MessageSquare size={16} /> 432 Comments</div>
                    <div className="flex items-center gap-2 hover:text-blue-600 cursor-pointer"><FileText size={16} /> 12 Pages</div>
                    <div className="pt-2 text-gray-500">WordPress 6.4.2 running MockTheme.</div>
                 </div>
              </div>

              <div className="col-span-1 md:col-span-2 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 shadow-sm p-0 rounded-sm">
                 <h2 className="text-sm font-semibold text-gray-900 dark:text-white px-4 py-3 border-b border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 rounded-t-sm">Quick Draft</h2>
                 <div className="p-4 space-y-4">
                    <div>
                      <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">Title</label>
                      <input type="text" className="w-full bg-white dark:bg-zinc-950 border border-gray-300 dark:border-zinc-700 rounded-sm px-3 py-1.5 focus:outline-none focus:border-blue-500 shadow-inner" />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">Content</label>
                      <textarea rows={4} className="w-full bg-white dark:bg-zinc-950 border border-gray-300 dark:border-zinc-700 rounded-sm px-3 py-1.5 focus:outline-none focus:border-blue-500 shadow-inner"></textarea>
                    </div>
                    <button className="bg-gray-100 hover:bg-gray-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 border border-gray-300 dark:border-zinc-600 text-gray-700 dark:text-gray-300 px-4 py-1.5 text-sm rounded-sm">Save Draft</button>
                 </div>
              </div>
            </div>

            <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 shadow-sm p-0 rounded-sm">
               <h2 className="text-sm font-semibold text-gray-900 dark:text-white px-4 py-3 border-b border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 rounded-t-sm">WooCommerce Status</h2>
               <div className="p-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                  <div className="p-4 bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-sm">
                     <div className="text-3xl font-normal text-blue-600">$24.5k</div>
                     <div className="text-xs text-gray-500 mt-1 uppercase">Net Sales</div>
                  </div>
                  <div className="p-4 bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-sm">
                     <div className="text-3xl font-normal text-gray-800 dark:text-gray-200">12</div>
                     <div className="text-xs text-gray-500 mt-1 uppercase">Orders to Fulfill</div>
                  </div>
                  <div className="p-4 bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-sm">
                     <div className="text-3xl font-normal text-gray-800 dark:text-gray-200">45</div>
                     <div className="text-xs text-gray-500 mt-1 uppercase">Products low in stock</div>
                  </div>
                  <div className="p-4 bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-sm">
                     <div className="text-3xl font-normal text-green-600">8.2%</div>
                     <div className="text-xs text-gray-500 mt-1 uppercase">Conversion Rate</div>
                  </div>
               </div>
            </div>
          </>
        )}

        {activeTab !== 'dashboard' && (
           <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 p-8 text-center rounded-sm text-gray-500 shadow-sm">
             <div className="inline-flex justify-center items-center w-16 h-16 rounded-full bg-gray-100 dark:bg-zinc-800 mb-4">
               <Settings size={32} className="text-gray-400" />
             </div>
             <h2 className="text-xl font-normal mb-2 text-gray-900 dark:text-white capitalize">{activeTab} Management</h2>
             <p>This is a mock interface for managing WordPress {activeTab}.</p>
             <button onClick={() => setActiveTab('dashboard')} className="mt-6 text-sm text-blue-600 hover:underline">Return to Dashboard</button>
           </div>
        )}
      </div>
    </div>
  );
}

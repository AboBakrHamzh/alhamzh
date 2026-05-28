import React, { useState } from 'react';
import { useLanguage } from '../i18n';
import { User, Lock, Mail, Heart, Trash2, ShoppingBag } from 'lucide-react';
import { useWishlist } from '../contexts/WishlistContext';
import { Link } from 'react-router-dom';

export function MyAccount() {
  const { t, language } = useLanguage();
  const [isLogin, setIsLogin] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const { wishlist, removeFromWishlist } = useWishlist();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };
  
  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <div className="woocommerce p-8 pt-2 max-w-[1000px] w-full mx-auto" id="primary">
      <main id="main" className="site-main" role="main">
        <header className="page-header mb-8 text-center">
          <h1 className="page-title text-3xl font-bold text-gray-900 dark:text-white">{t('myAccount')}</h1>
        </header>

        <div className="woocommerce-notices-wrapper"></div>

        {!isLoggedIn ? (
          <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-gray-100 dark:border-zinc-800 overflow-hidden shadow-sm max-w-[800px] mx-auto">
            <div className="flex border-b border-gray-100 dark:border-zinc-800">
              <button 
                className={`flex-1 py-4 text-center font-semibold transition-colors ${isLogin ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}`}
                onClick={() => setIsLogin(true)}
              >
                Login
              </button>
              <button 
                className={`flex-1 py-4 text-center font-semibold transition-colors ${!isLogin ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}`}
                onClick={() => setIsLogin(false)}
              >
                {t('register')}
              </button>
            </div>

            <div className="p-6 md:p-10">
              {isLogin ? (
                <form className="woocommerce-form woocommerce-form-login login flex flex-col gap-5" onSubmit={handleLogin}>
                  <div className="form-row">
                    <label htmlFor="username" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 flex items-center gap-2">
                      <User size={16} /> Username or email address <span className="text-red-500">*</span>
                    </label>
                    <input type="text" className="woocommerce-Input woocommerce-Input--text input-text w-full bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500" name="username" id="username" autoComplete="username" defaultValue="user@example.com" />
                  </div>
                  
                  <div className="form-row">
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 flex items-center gap-2">
                      <Lock size={16} /> Password <span className="text-red-500">*</span>
                    </label>
                    <input type="password" className="woocommerce-Input woocommerce-Input--text input-text w-full bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500" name="password" id="password" autoComplete="current-password" defaultValue="password" />
                  </div>

                  <div className="form-row flex items-center justify-between mt-2">
                    <label className="woocommerce-form__label woocommerce-form__label-for-checkbox woocommerce-form-login__rememberme inline-flex items-center gap-2 cursor-pointer">
                      <input className="woocommerce-form__input woocommerce-form__input-checkbox w-4 h-4 rounded text-blue-600 focus:ring-blue-500 bg-gray-50 border-gray-300 dark:bg-zinc-800 dark:border-zinc-700" name="rememberme" type="checkbox" id="rememberme" value="forever" /> 
                      <span className="text-sm text-gray-600 dark:text-gray-400">Remember me</span>
                    </label>
                    
                    <a href="#" className="text-sm text-blue-600 dark:text-blue-400 hover:underline">Lost your password?</a>
                  </div>

                  <div className="form-row mt-4">
                    <button type="submit" className="woocommerce-button button woocommerce-form-login__submit w-full bg-[#263627] hover:bg-[#1f2b1f] dark:bg-[#D2B582] dark:hover:bg-[#C1A572] dark:text-[#263627] text-white font-semibold py-3.5 rounded-xl transition-colors" name="login" value="Log in">Log in</button>
                  </div>
                </form>
              ) : (
                <form className="woocommerce-form woocommerce-form-register register flex flex-col gap-5">
                  <div className="form-row">
                    <label htmlFor="reg_email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 flex items-center gap-2">
                      <Mail size={16} /> Email address <span className="text-red-500">*</span>
                    </label>
                    <input type="email" className="woocommerce-Input woocommerce-Input--text input-text w-full bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500" name="email" id="reg_email" autoComplete="email" />
                  </div>

                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mt-2">
                    A link to set a new password will be sent to your email address.
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                    Your personal data will be used to support your experience throughout this website, to manage access to your account, and for other purposes described in our <a href="#" className="text-blue-600 dark:text-blue-400 hover:underline">privacy policy</a>.
                  </p>

                  <div className="form-row mt-4">
                    <button type="submit" className="woocommerce-Button button woocommerce-form-register__submit w-full bg-[#263627] hover:bg-[#1f2b1f] dark:bg-[#D2B582] dark:hover:bg-[#C1A572] dark:text-[#263627] text-white font-semibold py-3.5 rounded-xl transition-colors" name="register" value="Register">{t('register')}</button>
                  </div>
                </form>
              )}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-[250px_1fr] gap-8">
            <div className="bg-[#F5F2EC] dark:bg-zinc-900 rounded-3xl p-6 border border-[#263627]/5 dark:border-zinc-800 h-fit sticky top-24">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-full bg-[#263627] dark:bg-[#D2B582] text-white dark:text-[#263627] flex items-center justify-center font-bold text-xl">U</div>
                <div>
                  <h3 className="font-bold text-[#263627] dark:text-white leading-tight">Welcome back</h3>
                  <p className="text-sm text-[#987A5B] dark:text-[#D2B582]">user@example.com</p>
                </div>
              </div>
              <nav className="flex flex-col gap-2">
                <button className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white dark:bg-zinc-800 text-[#263627] dark:text-white font-semibold shadow-sm w-full text-start">
                  <Heart size={18} className="text-red-500" /> {language === 'ar' ? 'المفضلة' : 'Wishlist'}
                </button>
                <button className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white dark:hover:bg-zinc-800 text-gray-600 dark:text-gray-400 font-medium transition-colors w-full text-start">
                  <ShoppingBag size={18} /> {language === 'ar' ? 'الطلبات' : 'Orders'}
                </button>
                <button className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white dark:hover:bg-zinc-800 text-gray-600 dark:text-gray-400 font-medium transition-colors w-full text-start" onClick={handleLogout}>
                  <Lock size={18} /> {language === 'ar' ? 'تسجيل الخروج' : 'Logout'}
                </button>
              </nav>
            </div>
            
            <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 md:p-8 border border-gray-100 dark:border-zinc-800">
              <h2 className="text-2xl font-bold text-[#263627] dark:text-white mb-6 flex items-center gap-3">
                <Heart className="text-red-500" /> {language === 'ar' ? 'قائمة المفضلة' : 'My Wishlist'}
              </h2>
              
              {wishlist.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-gray-50 dark:bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300 dark:text-gray-600">
                    <Heart size={32} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{language === 'ar' ? 'المفضلة فارغة' : 'Your wishlist is empty'}</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">{language === 'ar' ? 'لم تقم بإضافة أي منتجات للمفضلة بعد.' : 'You haven\'t added any products to your wishlist yet.'}</p>
                  <Link to="/store" className="bg-[#263627] hover:bg-[#1f2b1f] dark:bg-[#D2B582] dark:hover:bg-white dark:text-[#263627] text-white px-6 py-3 rounded-xl font-bold transition-all inline-block">
                    {language === 'ar' ? 'تصفح المنتجات' : 'Browse Products'}
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {wishlist.map((item) => (
                    <div key={item.id} className="bg-[#F5F2EC] dark:bg-zinc-800 rounded-2xl overflow-hidden shadow-sm border border-[#263627]/5 flex flex-col group">
                      <Link to={`/product/${item.id}`} className="block relative aspect-square overflow-hidden bg-white">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      </Link>
                      <div className="p-4 flex flex-col flex-1">
                        <Link to={`/product/${item.id}`} className="font-bold text-[#263627] dark:text-white leading-tight mb-2 hover:text-[#987A5B] transition-colors">{item.name}</Link>
                        <span className="font-bold text-[#987A5B] dark:text-[#D2B582] mt-auto text-lg mb-4">{item.price} <span className="text-xs">SAR</span></span>
                        
                        <div className="flex gap-2">
                          <button 
                            className="bg-red-50 hover:bg-red-100 dark:bg-red-900/20 dark:hover:bg-red-900/40 text-red-500 p-2.5 rounded-xl transition-colors flex items-center justify-center"
                            onClick={() => removeFromWishlist(item.id)}
                            title={language === 'ar' ? 'إزالة من المفضلة' : 'Remove from wishlist'}
                          >
                            <Trash2 size={20} />
                          </button>
                          <Link 
                            to={`/product/${item.id}`}
                            className="flex-1 bg-[#263627] hover:bg-[#1f2b1f] dark:bg-[#D2B582] dark:hover:bg-white dark:text-[#263627] text-white py-2.5 rounded-xl font-bold transition-colors flex items-center justify-center"
                          >
                            {language === 'ar' ? 'عرض التفاصيل' : 'View Details'}
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

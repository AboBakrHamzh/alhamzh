import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from './theme';
import { LanguageProvider } from './i18n';
import { SidebarProvider } from './contexts/SidebarContext';
import { SettingsProvider } from './contexts/SettingsContext';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Home } from './pages/Home';
import { Explore } from './pages/Explore';
import { Subscriptions } from './pages/Subscriptions';
import { Store } from './pages/Store';
import { Library } from './pages/Library';
import { Watch } from './pages/Watch';
import { Channel } from './pages/Channel';
import { Gallery } from './pages/Gallery';
import { Videos } from './pages/Videos';
import { Portfolio } from './pages/Portfolio';
import { Projects } from './pages/Projects';
import { Blog } from './pages/Blog';
import { About } from './pages/About';
import { Cart } from './pages/Cart';
import { MyAccount } from './pages/MyAccount';
import { Dashboard } from './pages/Dashboard';
import { Settings } from './pages/Settings';
import { Boutique } from './pages/Boutique';
import { Product } from './pages/Product';
import { MobileNav } from './components/MobileNav';
import { WishlistProvider } from './contexts/WishlistContext';

function ScrollToTop() {
  const { pathname } = useLocation();
  
  useEffect(() => {
    // Only scroll to top of the main container, not window since app layout sets max-height on main
    const mainContainer = document.getElementById('main-scroll-container');
    if (mainContainer) {
      mainContainer.scrollTop = 0;
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <LanguageProvider>
      <SettingsProvider>
        <SidebarProvider>
          <ThemeProvider>
            <WishlistProvider>
              <Router>
                <ScrollToTop />
                <div id="page" className="site flex min-h-screen bg-[#EAE3D9] dark:bg-zinc-950 font-sans text-gray-900 dark:text-white selection:bg-[#987A5B]/30 dark:selection:bg-[#987A5B]/30 selection:text-[#263627] dark:selection:text-white">
                  <Sidebar />
              
              <main id="content" className="site-content flex-1 flex flex-col min-w-0 max-h-screen overflow-y-auto w-full pb-20 md:pb-0">
                <Header />
                
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/explore" element={<Explore />} />
                  <Route path="/subscriptions" element={<Subscriptions />} />
                  <Route path="/store" element={<Store />} />
                  <Route path="/product/:id" element={<Product />} />
                  <Route path="/library" element={<Library title="Library" />} />
                  <Route path="/history" element={<Library title="History" />} />
                  <Route path="/watch-later" element={<Library title="Watch Later" />} />
                  <Route path="/liked" element={<Library title="Liked Videos" />} />
                  <Route path="/watch/:id" element={<Watch />} />
                  <Route path="/channel/:id" element={<Channel />} />
                  <Route path="/gallery" element={<Gallery />} />
                  <Route path="/videos" element={<Videos />} />
                  <Route path="/portfolio" element={<Portfolio />} />
                  <Route path="/projects" element={<Projects />} />
                  <Route path="/blog" element={<Blog />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/my-account" element={<MyAccount />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/settings" element={<Settings />} />
                  <Route path="/boutique" element={<Boutique />} />
                </Routes>
              </main>
              <MobileNav />
            </div>
          </Router>
          </WishlistProvider>
        </ThemeProvider>
        </SidebarProvider>
      </SettingsProvider>
    </LanguageProvider>
  );
}

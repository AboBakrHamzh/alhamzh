import React, { useEffect, useState } from 'react';
import { useLanguage } from '../i18n';
import { ShoppingCart, MessageCircle, ChevronRight, ChevronLeft, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../contexts/WishlistContext';

interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
  colors?: string;
}

export function FeaturedProducts() {
  const { t, language } = useLanguage();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/wc/v3/products')
      .then(res => res.json())
      .then((data: Product[]) => {
        setProducts(data.slice(0, 4));
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch products', err);
        setLoading(false);
      });
  }, []);

  if (loading || products.length === 0) return null;

  return (
    <section className="mb-12 relative w-full overflow-hidden">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">{t('featuredProducts')}</h3>
        </div>
        <Link to="/store" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white flex items-center gap-1 px-3 py-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors border border-gray-200 dark:border-zinc-800">
          {t('seeAll')} {language === 'ar' ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map(product => {
          let parsedColors: string[] = [];
          try {
            if (product.colors) {
              parsedColors = JSON.parse(product.colors);
            }
          } catch (e) {}

          return (
            <div key={product.id} className="bg-[#F5F2EC] dark:bg-zinc-900 rounded-[2rem] overflow-hidden shadow-sm border border-[#263627]/10 dark:border-zinc-800 group hover:shadow-md transition-shadow relative flex flex-col">
              <div className="relative aspect-[3/4] overflow-hidden bg-white dark:bg-zinc-800">
                <Link to={`/store#product-${product.id}`} className="absolute inset-0 z-0">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </Link>
                
                {/* Gradient Overlay for Text Visibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none z-10"></div>
                
                {/* Content ON Image */}
                <div className="absolute bottom-0 left-0 right-0 p-5 z-20 flex flex-col gap-2 pointer-events-none">
                  <Link to={`/store#product-${product.id}`} className="pointer-events-auto">
                    <h2 className="font-bold text-xl text-white leading-tight drop-shadow-md line-clamp-1">{product.name}</h2>
                  </Link>
                  
                  {/* Stars Rating */}
                  <div className="flex items-center gap-1 text-[#FFD700]">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className={`w-4 h-4 ${i < 4 ? 'fill-current' : 'text-white/30 fill-current'}`} viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                    ))}
                    <span className="text-white/80 text-xs ms-1 mt-0.5 font-medium">(4.0)</span>
                  </div>

                  <div className="flex items-end justify-between mt-1">
                    <span className="font-bold text-2xl text-white drop-shadow-md">
                      {parseFloat(product.price).toFixed(2)} <span className="text-sm font-normal text-white/80">SAR</span>
                    </span>
                    
                    {parsedColors.length > 0 && (
                      <div className="flex items-center gap-1.5 bg-black/30 backdrop-blur-md p-1.5 rounded-full pointer-events-auto">
                        {parsedColors.map((color, idx) => (
                          <Link
                            to={`/product/${product.id}`}
                            key={idx} 
                            className="w-4 h-4 rounded-full border border-white/40 shadow-sm cursor-pointer hover:scale-110 transition-transform block"
                            style={{ backgroundColor: color }}
                            title={color}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                
                {/* Wishlist Button */}
                <button 
                  className="absolute top-4 end-4 z-20 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white flex items-center justify-center hover:bg-white hover:text-red-500 transition-colors shadow-sm select-none"
                  onClick={(e) => {
                    e.preventDefault();
                    const isLiked = isInWishlist(product.id);
                    isLiked ? removeFromWishlist(product.id) : addToWishlist(product);
                  }}
                >
                  <Heart size={20} className={`transition-colors drop-shadow-md ${isInWishlist(product.id) ? 'fill-red-500 text-red-500' : ''}`} />
                </button>
              </div>
              
              {/* Buttons BELOW Image */}
              <div className="p-4 flex flex-col gap-2 z-20 bg-[#F5F2EC] dark:bg-zinc-950/50">
                <div className="grid grid-cols-2 gap-2">
                  <button className="flex items-center justify-center gap-2 bg-[#263627] hover:bg-[#1f2b1f] dark:bg-[#D2B582] dark:hover:bg-white dark:text-[#263627] text-white px-2 py-3 rounded-xl text-xs font-bold transition-colors w-full shadow-sm">
                    <ShoppingCart size={18} /> {language === 'ar' ? 'أضف للسلة' : 'Add to cart'}
                  </button>
                  <a 
                    href={`https://wa.me/?text=I'm interested in buying ${product.name}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 bg-[#25D366] hover:bg-[#1DA851] text-white px-2 py-3 rounded-xl text-xs font-bold transition-colors shadow-sm w-full"
                  >
                    <MessageCircle size={18} /> {language === 'ar' ? 'واتساب' : 'WhatsApp'}
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

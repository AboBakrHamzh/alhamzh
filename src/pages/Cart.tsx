import React from 'react';
import { useLanguage } from '../i18n';
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';

export function Cart() {
  const { t } = useLanguage();
  
  // Mock cart items
  const cartItems = [
    { id: 1, name: 'Digital Art Pack', price: 15.00, quantity: 1, image: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=200&h=200&fit=crop' },
    { id: 2, name: 'UI Design Kit', price: 49.00, quantity: 2, image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=200&h=200&fit=crop' },
  ];

  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="woocommerce p-8 pt-2 max-w-[1200px] w-full mx-auto" id="primary">
      <main id="main" className="site-main" role="main">
        <header className="page-header mb-8">
          <h1 className="page-title text-3xl font-bold text-gray-900 dark:text-white">{t('cart')}</h1>
        </header>

        <div className="woocommerce-cart-form flex flex-col lg:flex-row gap-8">
          <div className="flex-1">
            <div className="shop_table shop_table_responsive cart woocommerce-cart-form__contents bg-white dark:bg-zinc-900 rounded-2xl border border-gray-100 dark:border-zinc-800 overflow-hidden">
              {cartItems.map((item) => (
                <div key={item.id} className="woocommerce-cart-form__cart-item cart_item flex items-center p-4 border-b border-gray-100 dark:border-zinc-800 last:border-0 hover:bg-gray-50 dark:hover:bg-zinc-900/50 transition-colors">
                  <div className="product-remove pe-4">
                    <button className="remove text-red-500 hover:text-red-700 transition-colors p-2" aria-label="Remove item">
                      <Trash2 size={20} />
                    </button>
                  </div>
                  
                  <div className="product-thumbnail w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100 dark:bg-zinc-800 me-4">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  
                  <div className="product-name flex-1 min-w-0">
                    <a href="#" className="font-semibold text-gray-900 dark:text-white truncate block">{item.name}</a>
                  </div>
                  
                  <div className="product-price px-4 hidden md:block">
                    <span className="woocommerce-Price-amount amount text-gray-600 dark:text-gray-400">
                      <bdi><span className="woocommerce-Price-currencySymbol">$</span>{item.price.toFixed(2)}</bdi>
                    </span>
                  </div>
                  
                  <div className="product-quantity px-4">
                    <div className="quantity flex items-center border border-gray-200 dark:border-zinc-700 rounded-full bg-white dark:bg-zinc-900 overflow-hidden">
                      <button className="px-3 py-1 text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors"><Minus size={14} /></button>
                      <input 
                        type="number" 
                        defaultValue={item.quantity} 
                        min="1" 
                        className="w-10 text-center bg-transparent border-none focus:ring-0 text-sm font-medium p-0 text-gray-900 dark:text-white appearance-none m-0" 
                      />
                      <button className="px-3 py-1 text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors"><Plus size={14} /></button>
                    </div>
                  </div>
                  
                  <div className="product-subtotal font-bold text-gray-900 dark:text-white min-w-[80px] text-end">
                    <span className="woocommerce-Price-amount amount">
                      <bdi><span className="woocommerce-Price-currencySymbol">$</span>{(item.price * item.quantity).toFixed(2)}</bdi>
                    </span>
                  </div>
                </div>
              ))}
              {cartItems.length === 0 && (
                <div className="p-8 text-center text-gray-500 dark:text-gray-400">
                  Your cart is currently empty.
                </div>
              )}
            </div>
            
            <div className="mt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="coupon flex w-full sm:w-auto gap-2">
                <input type="text" name="coupon_code" className="input-text bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-blue-500 dark:focus:border-blue-500 text-gray-900 dark:text-white" placeholder="Coupon code" />
                <button name="apply_coupon" className="button bg-gray-100 dark:bg-zinc-800 hover:bg-gray-200 dark:hover:bg-zinc-700 text-gray-900 dark:text-white px-6 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap">Apply coupon</button>
              </div>
              <button name="update_cart" className="button bg-gray-100 dark:bg-zinc-800 hover:bg-gray-200 dark:hover:bg-zinc-700 text-gray-900 dark:text-white px-6 py-2 rounded-full text-sm font-medium transition-colors w-full sm:w-auto">Update cart</button>
            </div>
          </div>

          <div className="cart-collaterals lg:w-80 flex-shrink-0">
            <div className="cart_totals bg-white dark:bg-zinc-900 rounded-2xl border border-gray-100 dark:border-zinc-800 p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Cart totals</h2>
              
              <table className="shop_table shop_table_responsive w-full text-sm mb-6">
                <tbody>
                  <tr className="cart-subtotal border-b border-gray-100 dark:border-zinc-800 flex justify-between py-3">
                    <th className="font-medium text-gray-600 dark:text-gray-400">Subtotal</th>
                    <td className="text-gray-900 dark:text-white font-semibold">
                      <span className="woocommerce-Price-amount amount font-semibold"><bdi><span className="woocommerce-Price-currencySymbol">$</span>{total.toFixed(2)}</bdi></span>
                    </td>
                  </tr>
                  <tr className="order-total flex justify-between py-4 mt-2">
                    <th className="font-bold text-gray-900 dark:text-white text-base">Total</th>
                    <td className="text-gray-900 dark:text-white font-bold text-lg">
                      <span className="woocommerce-Price-amount amount"><bdi><span className="woocommerce-Price-currencySymbol">$</span>{total.toFixed(2)}</bdi></span>
                    </td>
                  </tr>
                </tbody>
              </table>
              
              <div className="wc-proceed-to-checkout flex flex-col gap-3">
                <a href="#" className="checkout-button button alt w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-full flex items-center justify-center gap-2 transition-colors">
                  Proceed to checkout <ArrowRight size={18} />
                </a>
                <a href="https://wa.me/?text=I'd%20like%20to%20checkout%20my%20cart" target="_blank" rel="noopener noreferrer" className="checkout-button button alt w-full bg-[#25D366] hover:bg-[#1DA851] text-white font-medium py-3 rounded-full flex items-center justify-center gap-2 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                  Checkout via WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

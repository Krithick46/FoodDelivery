import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useEffect } from 'react';
import CartItem from './CartItem';
import CartSummary from './CartSummary';

export default function CartSidebar() {
  const { cartItems, isCartOpen, setIsCartOpen, clearCart, cartCount } = useCart();

  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isCartOpen]);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full sm:w-96 bg-white dark:bg-dark-card shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-dark-border">
              <div className="flex items-center gap-2">
                <ShoppingBag size={18} className="text-ink dark:text-white" />
                <h2 className="font-extrabold text-ink dark:text-white text-base">
                  Cart
                </h2>
                {cartCount > 0 && (
                  <span className="w-5 h-5 bg-yellow text-ink text-[10px] font-bold rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1">
                {cartItems.length > 0 && (
                  <button
                    onClick={clearCart}
                    className="flex items-center gap-1 px-3 py-1.5 text-xs text-muted hover:text-ink dark:hover:text-white rounded-lg transition-colors font-semibold"
                  >
                    <Trash2 size={12} />
                    Clear
                  </button>
                )}
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 text-muted hover:text-ink dark:hover:text-white transition-colors"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Content */}
            {cartItems.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex-1 flex flex-col items-center justify-center gap-4 px-5"
              >
                <div className="text-6xl">🛒</div>
                <div className="text-center">
                  <h3 className="font-extrabold text-lg text-ink dark:text-white">
                    Cart is empty
                  </h3>
                  <p className="text-muted mt-1 text-sm">
                    Add items from a restaurant to start an order
                  </p>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="px-6 py-3 bg-ink dark:bg-white text-white dark:text-ink font-bold text-sm rounded-xl hover:opacity-80 transition-opacity"
                >
                  Browse Restaurants
                </button>
              </motion.div>
            ) : (
              <div className="flex-1 flex flex-col overflow-hidden">
                {/* Items */}
                <div className="flex-1 overflow-y-auto px-5 py-2">
                  <AnimatePresence>
                    {cartItems.map((item) => (
                      <CartItem key={item.id} item={item} />
                    ))}
                  </AnimatePresence>
                </div>

                {/* Summary */}
                <div className="px-5 pb-5">
                  <CartSummary />
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

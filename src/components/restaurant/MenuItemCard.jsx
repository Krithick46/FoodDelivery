import { motion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { VegBadge } from '../ui/Badge';
import { useCart } from '../../context/CartContext';

export default function MenuItemCard({ item, restaurantId }) {
  const { addToCart, updateQuantity, getItemQuantity } = useCart();
  const quantity = getItemQuantity(item.id);

  const handleAdd = () => {
    addToCart(item, restaurantId);
  };

  const handleIncrease = () => {
    updateQuantity(item.id, quantity + 1);
  };

  const handleDecrease = () => {
    updateQuantity(item.id, quantity - 1);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex gap-4 p-4 bg-white dark:bg-dark-card hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors border-b border-gray-100 dark:border-dark-border last:border-0"
    >
      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start gap-2 mb-1">
          <VegBadge isVeg={item.isVeg} />
          <h4 className="font-semibold text-gray-900 dark:text-white text-sm leading-tight">
            {item.name}
          </h4>
        </div>
        <p className="text-sm font-bold text-gray-900 dark:text-white mt-1.5">
          ₹{item.price}
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2 leading-relaxed">
          {item.description}
        </p>
      </div>

      {/* Image + Add button */}
      <div className="relative flex-shrink-0 w-28">
        <div className="w-28 h-24 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>

        {/* Add/Quantity controls */}
        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2">
          {quantity === 0 ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAdd}
              className="flex items-center gap-1 px-4 py-1.5 bg-white dark:bg-dark-card border-2 border-yellow text-ink dark:text-white font-bold text-sm rounded-lg shadow-sm hover:bg-yellow/10 transition-colors whitespace-nowrap"
            >
              <Plus size={14} />
              ADD
            </motion.button>
          ) : (
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="flex items-center bg-ink dark:bg-white rounded-lg shadow overflow-hidden"
            >
              <button
                onClick={handleDecrease}
                className="w-7 h-7 flex items-center justify-center text-white dark:text-ink hover:opacity-70 transition-opacity"
              >
                <Minus size={12} />
              </button>
              <span className="w-7 text-center text-sm font-bold text-white dark:text-ink">
                {quantity}
              </span>
              <button
                onClick={handleIncrease}
                className="w-7 h-7 flex items-center justify-center text-white dark:text-ink hover:opacity-70 transition-opacity"
              >
                <Plus size={12} />
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

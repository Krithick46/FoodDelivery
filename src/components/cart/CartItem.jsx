import { motion } from 'framer-motion';
import { Plus, Minus, Trash2 } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { VegBadge } from '../ui/Badge';

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex gap-3 py-3 border-b border-gray-100 dark:border-dark-border last:border-0"
    >
      {/* Image */}
      <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-gray-100 dark:bg-gray-800">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 mb-0.5">
          <VegBadge isVeg={item.isVeg} />
          <span className="font-semibold text-gray-900 dark:text-white text-sm line-clamp-1">
            {item.name}
          </span>
        </div>
        <p className="text-sm font-bold text-ink dark:text-white">
          ₹{(item.price * item.quantity).toLocaleString('en-IN')}
        </p>
        <p className="text-xs text-gray-400 dark:text-gray-500">
          ₹{item.price} × {item.quantity}
        </p>
      </div>

      {/* Quantity + Remove */}
      <div className="flex flex-col items-end justify-between gap-1 flex-shrink-0">
        <button
          onClick={() => removeFromCart(item.id)}
          className="text-gray-300 dark:text-gray-600 hover:text-red-400 dark:hover:text-red-400 transition-colors"
          aria-label="Remove item"
        >
          <Trash2 size={14} />
        </button>
        <div className="flex items-center bg-ink dark:bg-white rounded-lg overflow-hidden">
          <button
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
            className="w-6 h-6 flex items-center justify-center text-white dark:text-ink hover:opacity-70 transition-opacity"
          >
            <Minus size={10} />
          </button>
          <span className="w-6 text-center text-xs font-bold text-white dark:text-ink">
            {item.quantity}
          </span>
          <button
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
            className="w-6 h-6 flex items-center justify-center text-white dark:text-ink hover:opacity-70 transition-opacity"
          >
            <Plus size={10} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

import { Bike, Receipt, Tag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import toast from 'react-hot-toast';

export default function CartSummary() {
  const { cartSubtotal, deliveryFee, taxes, cartTotal } = useCart();

  const handleCheckout = () => {
    toast('Feature coming soon! 🚀', {
      icon: '🛒',
      style: {
        borderRadius: '12px',
        fontWeight: '600',
      },
    });
  };

  return (
    <div className="border-t border-gray-100 dark:border-dark-border pt-4 mt-4">
      <h3 className="font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
        <Receipt size={16} className="text-muted" />
        Bill Details
      </h3>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between text-gray-600 dark:text-gray-400">
          <span>Item total</span>
          <span>₹{cartSubtotal.toLocaleString('en-IN')}</span>
        </div>

        <div className="flex justify-between text-gray-600 dark:text-gray-400">
          <span className="flex items-center gap-1">
            <Bike size={14} />
            Delivery fee
          </span>
          {deliveryFee === 0 ? (
            <span className="text-green-500 font-semibold flex items-center gap-1">
              <Tag size={12} /> FREE
            </span>
          ) : (
            <span>₹{deliveryFee}</span>
          )}
        </div>

        {deliveryFee > 0 && (
          <p className="text-xs text-gray-400 dark:text-gray-500">
            Add ₹{299 - cartSubtotal} more for free delivery
          </p>
        )}

        <div className="flex justify-between text-gray-600 dark:text-gray-400">
          <span>GST & taxes (5%)</span>
          <span>₹{taxes}</span>
        </div>

        <div className="flex justify-between font-bold text-gray-900 dark:text-white text-base pt-2 border-t border-gray-100 dark:border-dark-border mt-2">
          <span>Total</span>
          <span>₹{cartTotal.toLocaleString('en-IN')}</span>
        </div>
      </div>

      <button
        onClick={handleCheckout}
        className="w-full mt-4 py-3.5 bg-ink dark:bg-white text-white dark:text-ink font-bold rounded-xl hover:opacity-80 active:scale-[.98] transition-all text-sm"
      >
        Proceed to Checkout — ₹{cartTotal.toLocaleString('en-IN')}
      </button>

      <p className="text-xs text-center text-gray-400 dark:text-gray-500 mt-2">
        By placing your order, you agree to our Terms of Service
      </p>
    </div>
  );
}

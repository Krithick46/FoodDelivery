import { motion } from 'framer-motion';
import { Package, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { mockOrders } from '../../data/mockData';
import { StatusBadge } from '../ui/Badge';

function OrderCard({ order }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      layout
      className="card p-4"
    >
      <div
        className="flex items-start justify-between cursor-pointer"
        onClick={() => setExpanded((p) => !p)}
      >
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
            <Package size={18} className="text-primary" />
          </div>
          <div>
            <p className="font-semibold text-gray-900 dark:text-white text-sm">
              {order.restaurantName}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
              {new Date(order.date).toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              })}
              {' '}• {order.id}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="font-bold text-gray-900 dark:text-white text-sm">
              ₹{order.total.toLocaleString('en-IN')}
            </p>
            <StatusBadge status={order.status} />
          </div>
          <div className="text-gray-400">
            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </div>
        </div>
      </div>

      <motion.div
        initial={false}
        animate={{ height: expanded ? 'auto' : 0, opacity: expanded ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        className="overflow-hidden"
      >
        <div className="mt-4 pt-4 border-t border-gray-100 dark:border-dark-border space-y-2">
          {order.items.map((item, i) => (
            <div key={i} className="flex justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">
                {item.name} × {item.qty}
              </span>
              <span className="font-medium text-gray-900 dark:text-white">
                ₹{(item.price * item.qty).toLocaleString('en-IN')}
              </span>
            </div>
          ))}
          <div className="pt-2 border-t border-gray-100 dark:border-dark-border flex justify-between font-bold text-sm">
            <span className="text-gray-900 dark:text-white">Total</span>
            <span className="text-primary">₹{order.total.toLocaleString('en-IN')}</span>
          </div>
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="w-full mt-2 py-2 border-2 border-primary text-primary font-semibold text-sm rounded-xl hover:bg-orange-50 dark:hover:bg-orange-900/20 transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              toast('Reorder feature coming soon! 🚀', { icon: '🛒' });
            }}
          >
            Reorder
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function OrderHistory() {
  return (
    <div className="mt-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white">Order History</h2>
        <span className="text-sm text-gray-500 dark:text-gray-400">{mockOrders.length} orders</span>
      </div>

      {mockOrders.length === 0 ? (
        <div className="card p-12 text-center">
          <div className="text-6xl mb-4">📦</div>
          <h3 className="font-bold text-gray-900 dark:text-white">No orders yet</h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">
            Your order history will appear here
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {mockOrders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      )}
    </div>
  );
}

import { motion } from 'framer-motion';
import { categories } from '../../data/mockData';

export default function CategoryScroll({ activeCategory, onCategorySelect }) {
  return (
    <section className="py-8 bg-white dark:bg-dark-card border-b border-gray-100 dark:border-dark-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-5">
          What are you craving?
        </h2>
        <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-1">
          {/* All option */}
          <motion.button
            key="all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onCategorySelect(null)}
            className={`flex-shrink-0 flex flex-col items-center gap-2 px-5 py-3 rounded-2xl border-2 transition-all duration-200 ${
              activeCategory === null
                ? 'border-primary bg-orange-50 dark:bg-orange-900/20 text-primary'
                : 'border-gray-100 dark:border-dark-border bg-gray-50 dark:bg-dark-bg text-gray-600 dark:text-gray-400 hover:border-gray-200'
            }`}
          >
            <span className="text-2xl">🍽️</span>
            <span className="text-xs font-semibold whitespace-nowrap">All</span>
          </motion.button>

          {categories.map((cat) => (
            <motion.button
              key={cat.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onCategorySelect(cat.id === activeCategory ? null : cat.id)}
              className={`flex-shrink-0 flex flex-col items-center gap-2 px-5 py-3 rounded-2xl border-2 transition-all duration-200 ${
                activeCategory === cat.id
                  ? 'border-primary bg-orange-50 dark:bg-orange-900/20 text-primary'
                  : 'border-gray-100 dark:border-dark-border bg-gray-50 dark:bg-dark-bg text-gray-600 dark:text-gray-400 hover:border-gray-200'
              }`}
            >
              <span className="text-2xl">{cat.emoji}</span>
              <span className="text-xs font-semibold whitespace-nowrap">{cat.name}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}

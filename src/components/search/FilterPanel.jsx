import { motion } from 'framer-motion';
import { SlidersHorizontal, X } from 'lucide-react';

const cuisines = [
  'Pizza', 'Burger', 'Sushi', 'Biryani', 'Desserts', 'Chinese',
  'Salads', 'Tacos', 'Pasta', 'Coffee', 'Indian', 'Italian',
];

const sortOptions = [
  { value: 'default', label: 'Relevance' },
  { value: 'rating', label: 'Rating' },
  { value: 'deliveryTime', label: 'Delivery Time' },
  { value: 'price', label: 'Price (Low to High)' },
];

export default function FilterPanel({
  selectedCuisines,
  onCuisineToggle,
  minRating,
  onRatingChange,
  sortBy,
  onSortChange,
  onClearFilters,
  activeFiltersCount,
}) {
  return (
    <div className="bg-white dark:bg-dark-card rounded-2xl border border-gray-100 dark:border-dark-border p-5 sticky top-24">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2 font-bold text-gray-900 dark:text-white">
          <SlidersHorizontal size={18} className="text-primary" />
          Filters
          {activeFiltersCount > 0 && (
            <span className="w-5 h-5 bg-primary text-white text-xs font-bold rounded-full flex items-center justify-center">
              {activeFiltersCount}
            </span>
          )}
        </div>
        {activeFiltersCount > 0 && (
          <button
            onClick={onClearFilters}
            className="flex items-center gap-1 text-xs text-primary hover:text-primary-600 font-semibold"
          >
            <X size={12} />
            Clear all
          </button>
        )}
      </div>

      {/* Sort By */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Sort By</h3>
        <div className="space-y-2">
          {sortOptions.map((opt) => (
            <label key={opt.value} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="radio"
                name="sort"
                value={opt.value}
                checked={sortBy === opt.value}
                onChange={() => onSortChange(opt.value)}
                className="w-4 h-4 text-primary focus:ring-primary border-gray-300 dark:border-gray-600"
              />
              <span className="text-sm text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                {opt.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Min Rating */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300">Min Rating</h3>
          <span className="text-sm font-bold text-primary">{minRating > 0 ? `★ ${minRating}+` : 'Any'}</span>
        </div>
        <input
          type="range"
          min="0"
          max="5"
          step="0.5"
          value={minRating}
          onChange={(e) => onRatingChange(parseFloat(e.target.value))}
          className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary"
        />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>0</span>
          <span>2.5</span>
          <span>5</span>
        </div>
      </div>

      {/* Cuisine */}
      <div>
        <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Cuisine Type</h3>
        <div className="space-y-2 max-h-64 overflow-y-auto scrollbar-hide">
          {cuisines.map((cuisine) => (
            <label key={cuisine} className="flex items-center gap-2.5 cursor-pointer group">
              <motion.div
                whileTap={{ scale: 0.9 }}
                className={`w-4 h-4 rounded border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                  selectedCuisines.includes(cuisine)
                    ? 'bg-primary border-primary'
                    : 'border-gray-300 dark:border-gray-600 group-hover:border-primary'
                }`}
                onClick={() => onCuisineToggle(cuisine)}
              >
                {selectedCuisines.includes(cuisine) && (
                  <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </motion.div>
              <span className="text-sm text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                {cuisine}
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}

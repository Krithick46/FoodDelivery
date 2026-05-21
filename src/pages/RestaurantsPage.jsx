import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, X, Star, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { restaurants as allRestaurants } from '../data/mockData';
import toast from 'react-hot-toast';

const cuisineFilters = ['All', 'Pizza', 'Burger', 'Biryani', 'Chinese', 'Sushi', 'Desserts'];

const sortOptions = [
  { value: 'default', label: 'Popular' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'deliveryTime', label: 'Fastest' },
  { value: 'price', label: 'Price ↑' },
];

function RestaurantCard({ restaurant }) {
  const { toggleWishlist, isWishlisted } = useWishlist();
  const wishlisted = isWishlisted(restaurant.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="group relative bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border rounded-2xl overflow-hidden hover:border-yellow dark:hover:border-yellow transition-colors duration-200"
    >
      <Link to={`/restaurant/${restaurant.id}`} className="block">
        <div className="relative h-44 overflow-hidden bg-gray-100 dark:bg-dark-border">
          <img
            src={restaurant.image}
            alt={restaurant.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-white dark:bg-dark-card rounded-md px-2 py-0.5 shadow-sm">
            <Star size={11} className="text-yellow fill-yellow" />
            <span className="text-xs font-bold text-ink dark:text-white">{restaurant.rating}</span>
          </div>
        </div>

        <div className="p-4">
          <h3 className="font-bold text-base text-ink dark:text-white leading-tight">{restaurant.name}</h3>
          <p className="text-xs text-muted mt-1">{restaurant.cuisine.join(' · ')}</p>
          <div className="flex items-center gap-4 mt-3">
            <span className="flex items-center gap-1 text-xs text-muted">
              <Clock size={12} />
              {restaurant.deliveryTime} min
            </span>
            <span className="text-xs text-muted">₹{restaurant.priceForTwo} for two</span>
            {restaurant.tags[0] && (
              <span className="ml-auto text-[10px] font-bold bg-yellow/20 text-ink dark:text-yellow px-2 py-0.5 rounded-full">
                {restaurant.tags[0]}
              </span>
            )}
          </div>
        </div>
      </Link>

      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          toggleWishlist(restaurant.id, restaurant.name);
        }}
        className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white dark:bg-dark-card flex items-center justify-center shadow-sm"
        aria-label={wishlisted ? 'Unsave' : 'Save'}
      >
        <span className={`text-sm ${wishlisted ? '' : 'opacity-40'}`}>
          {wishlisted ? '❤️' : '♡'}
        </span>
      </button>
    </motion.div>
  );
}

function SkeletonCard() {
  return (
    <div className="rounded-2xl border border-gray-100 dark:border-dark-border overflow-hidden animate-pulse">
      <div className="h-44 bg-gray-100 dark:bg-dark-border" />
      <div className="p-4 space-y-2">
        <div className="h-4 bg-gray-100 dark:bg-dark-border rounded w-3/4" />
        <div className="h-3 bg-gray-100 dark:bg-dark-border rounded w-1/2" />
        <div className="h-3 bg-gray-100 dark:bg-dark-border rounded w-2/3 mt-3" />
      </div>
    </div>
  );
}

export default function RestaurantsPage() {
  const [query, setQuery] = useState('');
  const [activeCuisine, setActiveCuisine] = useState('All');
  const [sortBy, setSortBy] = useState('default');
  const [loading] = useState(false);

  const filtered = useMemo(() => {
    let list = [...allRestaurants];
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.cuisine.some((c) => c.toLowerCase().includes(q))
      );
    }
    if (activeCuisine !== 'All') {
      list = list.filter((r) =>
        r.cuisine.some((c) => c.toLowerCase().includes(activeCuisine.toLowerCase()))
      );
    }
    if (sortBy === 'rating') list.sort((a, b) => b.rating - a.rating);
    else if (sortBy === 'deliveryTime') list.sort((a, b) => a.deliveryTime - b.deliveryTime);
    else if (sortBy === 'price') list.sort((a, b) => a.priceForTwo - b.priceForTwo);
    return list;
  }, [query, activeCuisine, sortBy]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="min-h-screen bg-white dark:bg-dark-bg"
    >
      {/* Page header */}
      <div className="border-b border-gray-100 dark:border-dark-border px-6 md:px-12 py-10">
        <p className="text-xs font-bold tracking-widest text-muted uppercase mb-1">Near You</p>
        <h1 className="text-4xl md:text-5xl font-extrabold text-ink dark:text-white">Restaurants</h1>
      </div>

      <div className="px-6 md:px-12 py-8 max-w-7xl mx-auto">
        {/* Search + Sort row */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search restaurants or cuisines..."
              className="w-full pl-10 pr-10 py-3 text-sm bg-surface dark:bg-dark-card border border-gray-100 dark:border-dark-border rounded-xl text-ink dark:text-white placeholder-muted focus:outline-none focus:border-yellow transition-colors"
            />
            {query && (
              <button onClick={() => setQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-ink">
                <X size={15} />
              </button>
            )}
          </div>

          <div className="flex gap-2 flex-wrap">
            {sortOptions.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setSortBy(opt.value)}
                className={`px-4 py-2.5 text-xs font-bold rounded-xl border transition-colors ${
                  sortBy === opt.value
                    ? 'bg-ink dark:bg-white text-white dark:text-ink border-ink dark:border-white'
                    : 'bg-white dark:bg-dark-card text-muted border-gray-100 dark:border-dark-border hover:border-ink dark:hover:border-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Cuisine chips */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2 mb-8">
          {cuisineFilters.map((c) => (
            <button
              key={c}
              onClick={() => setActiveCuisine(c)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${
                activeCuisine === c
                  ? 'bg-yellow border-yellow text-ink'
                  : 'bg-white dark:bg-dark-card border-gray-100 dark:border-dark-border text-muted hover:text-ink dark:hover:text-white'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Count */}
        <p className="text-sm text-muted mb-6">
          {filtered.length} {filtered.length === 1 ? 'restaurant' : 'restaurants'}
          {activeCuisine !== 'All' && ` for "${activeCuisine}"`}
          {query && ` matching "${query}"`}
        </p>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-5xl mb-4">🍽️</p>
            <p className="text-xl font-bold text-ink dark:text-white mb-2">No restaurants found</p>
            <p className="text-sm text-muted mb-6">Try a different search or cuisine filter</p>
            <button
              onClick={() => { setQuery(''); setActiveCuisine('All'); }}
              className="px-6 py-3 bg-ink text-white rounded-full text-sm font-bold hover:opacity-80"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((r, i) => (
              <motion.div
                key={r.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
              >
                <RestaurantCard restaurant={r} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

import { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Star,
  Clock,
  Bike,
  Heart,
  MapPin,
  ChevronRight,
} from 'lucide-react';
import { restaurants } from '../data/mockData';
import MenuSection from '../components/restaurant/MenuSection';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { TagBadge } from '../components/ui/Badge';
import { MenuItemSkeleton } from '../components/ui/Skeleton';

const pageVariants = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
};

export default function RestaurantDetailPage() {
  const { id } = useParams();
  const restaurant = restaurants.find((r) => r.id === id);
  const { toggleWishlist, isWishlisted } = useWishlist();
  const { cartCount, setIsCartOpen } = useCart();
  const [activeCategory, setActiveCategory] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isHeaderSticky, setIsHeaderSticky] = useState(false);
  const sectionRefs = useRef([]);
  const categoryTabsRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsHeaderSticky(window.scrollY > 300);

      if (!sectionRefs.current || !restaurant) return;
      const scrollY = window.scrollY + 160;

      for (let i = restaurant.menu.length - 1; i >= 0; i--) {
        const ref = sectionRefs.current[i];
        if (ref && ref.offsetTop <= scrollY) {
          setActiveCategory(i);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [restaurant]);

  const scrollToSection = (index) => {
    const ref = sectionRefs.current[index];
    if (ref) {
      const offset = 140;
      const top = ref.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  if (!restaurant) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🍽️</div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Restaurant not found</h2>
          <Link
            to="/restaurants"
            className="mt-4 inline-flex items-center gap-2 text-primary font-semibold"
          >
            <ArrowLeft size={18} />
            Back to Restaurants
          </Link>
        </div>
      </div>
    );
  }

  const wishlisted = isWishlisted(restaurant.id);
  const ratingColor =
    restaurant.rating >= 4.5
      ? 'bg-green-500'
      : restaurant.rating >= 4.0
      ? 'bg-green-400'
      : 'bg-yellow-400';

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.3 }}
    >
      {/* Hero Image */}
      <div className="relative h-64 sm:h-80 overflow-hidden">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        {/* Back button */}
        <Link
          to="/restaurants"
          className="absolute top-4 left-4 sm:top-6 sm:left-6 w-10 h-10 bg-white/90 dark:bg-dark-card/90 rounded-full flex items-center justify-center shadow-md hover:bg-white transition-colors"
        >
          <ArrowLeft size={20} className="text-gray-800 dark:text-white" />
        </Link>

        {/* Wishlist */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => toggleWishlist(restaurant.id, restaurant.name)}
          className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 bg-white/90 dark:bg-dark-card/90 rounded-full flex items-center justify-center shadow-md"
        >
          <Heart
            size={20}
            className={wishlisted ? 'text-red-500 fill-red-500' : 'text-gray-600'}
          />
        </motion.button>

        {/* Bottom info overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 text-white">
          <div className="flex items-end justify-between">
            <div>
              <h1 className="text-2xl sm:text-3xl font-black">{restaurant.name}</h1>
              <p className="text-sm opacity-90 mt-1">{restaurant.cuisine.join(' • ')}</p>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {restaurant.tags.map((tag) => (
                  <span key={tag} className="px-2 py-0.5 bg-white/20 backdrop-blur-sm text-xs font-medium rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className={`flex items-center gap-1 px-3 py-1.5 ${ratingColor} rounded-xl shadow`}>
              <Star size={14} fill="white" className="text-white" />
              <span className="text-white font-bold text-sm">{restaurant.rating}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Info bar */}
      <div className="bg-white dark:bg-dark-card border-b border-gray-100 dark:border-dark-border">
        <div className="max-w-4xl mx-auto px-4 py-3 flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
          <span className="flex items-center gap-1.5">
            <Clock size={15} className="text-primary" />
            {restaurant.deliveryTime} mins delivery
          </span>
          <span className="flex items-center gap-1.5">
            <Bike size={15} className="text-primary" />
            {restaurant.minOrder >= 299 ? 'Free delivery' : `Min order ₹${restaurant.minOrder}`}
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin size={15} className="text-primary" />
            {restaurant.distance}
          </span>
          <span className="text-gray-500">₹{restaurant.priceForTwo} for two</span>
          {restaurant.isVeg && (
            <span className="flex items-center gap-1 text-green-600 font-medium">
              <span className="w-3 h-3 rounded-sm border-2 border-green-600 flex items-center justify-center">
                <span className="w-1.5 h-1.5 bg-green-600 rounded-full" />
              </span>
              Pure Veg
            </span>
          )}
        </div>
      </div>

      {/* Sticky category tabs */}
      <div
        ref={categoryTabsRef}
        className={`sticky top-16 z-30 bg-white dark:bg-dark-card border-b border-gray-100 dark:border-dark-border transition-shadow ${
          isHeaderSticky ? 'shadow-md' : ''
        }`}
      >
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex overflow-x-auto scrollbar-hide">
            {restaurant.menu.map((cat, i) => (
              <button
                key={cat.category}
                onClick={() => {
                  setActiveCategory(i);
                  scrollToSection(i);
                }}
                className={`flex-shrink-0 px-4 py-4 text-sm font-semibold transition-colors border-b-2 ${
                  activeCategory === i
                    ? 'text-primary border-primary'
                    : 'text-gray-500 dark:text-gray-400 border-transparent hover:text-gray-700 dark:hover:text-gray-200'
                }`}
              >
                {cat.category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        {isLoading ? (
          <div className="space-y-6">
            {[1, 2].map((i) => (
              <div key={i}>
                <div className="h-12 bg-gray-100 dark:bg-gray-800 rounded-lg mb-2 animate-pulse" />
                {[1, 2, 3].map((j) => (
                  <MenuItemSkeleton key={j} />
                ))}
              </div>
            ))}
          </div>
        ) : (
          restaurant.menu.map((cat, i) => (
            <MenuSection
              key={cat.category}
              category={cat}
              restaurantId={restaurant.id}
              ref={(el) => (sectionRefs.current[i] = el)}
            />
          ))
        )}
      </div>

      {/* Floating cart button (mobile) */}
      {cartCount > 0 && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="fixed bottom-6 left-4 right-4 lg:hidden z-30"
        >
          <button
            onClick={() => setIsCartOpen(true)}
            className="w-full py-4 bg-primary text-white font-bold rounded-2xl flex items-center justify-between px-5 shadow-lg shadow-orange-200 dark:shadow-orange-900/30"
          >
            <span className="w-7 h-7 bg-white/20 rounded-lg flex items-center justify-center text-sm font-black">
              {cartCount}
            </span>
            <span>View Cart</span>
            <ChevronRight size={20} />
          </button>
        </motion.div>
      )}
    </motion.div>
  );
}

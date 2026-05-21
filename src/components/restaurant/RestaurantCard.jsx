import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Clock, Heart, Star, Bike } from 'lucide-react';
import { useWishlist } from '../../context/WishlistContext';
import { TagBadge } from '../ui/Badge';

export default function RestaurantCard({ restaurant }) {
  const { toggleWishlist, isWishlisted } = useWishlist();
  const wishlisted = isWishlisted(restaurant.id);

  const ratingColor = 'bg-white dark:bg-dark-card';

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className="group relative cursor-pointer bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border rounded-2xl overflow-hidden hover:border-yellow dark:hover:border-yellow transition-colors"
    >
      <Link to={`/restaurant/${restaurant.id}`} className="block">
        {/* Image */}
        <div className="relative overflow-hidden h-48">
          <img
            src={restaurant.image}
            alt={restaurant.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

          {/* Rating badge */}
          <div className="absolute bottom-3 left-3 flex items-center gap-1 px-2 py-0.5 bg-white dark:bg-dark-card rounded-md shadow-sm">
            <Star size={11} className="text-yellow fill-yellow" />
            <span className="text-ink dark:text-white text-xs font-bold">{restaurant.rating}</span>
          </div>

          {/* Veg indicator */}
          {restaurant.isVeg && (
            <div className="absolute top-3 left-3 bg-green-500 text-white text-xs font-bold px-2 py-0.5 rounded-md">
              Pure Veg
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-bold text-gray-900 dark:text-white text-base leading-tight flex-1 line-clamp-1">
              {restaurant.name}
            </h3>
          </div>

          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-1">
            {restaurant.cuisine.join(' • ')}
          </p>

          <div className="flex items-center gap-4 mt-3 text-xs text-gray-500 dark:text-gray-400">
            <div className="flex items-center gap-1">
              <Clock size={13} />
              <span>{restaurant.deliveryTime} mins</span>
            </div>
            <div className="flex items-center gap-1">
              <Bike size={13} />
              <span>{restaurant.minOrder >= 299 ? 'Free delivery' : `Min ₹${restaurant.minOrder}`}</span>
            </div>
            <span>₹{restaurant.priceForTwo} for two</span>
          </div>

          {/* Tags */}
          {restaurant.tags.length > 0 && (
            <div className="flex gap-1.5 mt-3 flex-wrap">
              {restaurant.tags.slice(0, 2).map((tag) => (
                <TagBadge key={tag} label={tag} />
              ))}
            </div>
          )}
        </div>
      </Link>

      {/* Wishlist button - positioned absolutely */}
      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          toggleWishlist(restaurant.id, restaurant.name);
        }}
        className="absolute top-3 right-3 w-8 h-8 bg-white/90 dark:bg-dark-card/90 rounded-full flex items-center justify-center shadow-sm hover:scale-110 transition-transform"
        style={{ position: 'absolute' }}
        aria-label={wishlisted ? 'Remove from favourites' : 'Add to favourites'}
      >
        <Heart
          size={16}
          className={wishlisted ? 'text-red-500 fill-red-500' : 'text-gray-400'}
        />
      </button>
    </motion.div>
  );
}

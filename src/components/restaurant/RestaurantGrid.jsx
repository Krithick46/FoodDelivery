import { motion } from 'framer-motion';
import RestaurantCard from './RestaurantCard';
import { RestaurantCardSkeleton } from '../ui/Skeleton';
import { UtensilsCrossed } from 'lucide-react';

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

export default function RestaurantGrid({ restaurants, isLoading }) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <RestaurantCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (!isLoading && restaurants.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center py-24 gap-5"
      >
        <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
          <UtensilsCrossed size={36} className="text-gray-300 dark:text-gray-600" />
        </div>
        <div className="text-center">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">No restaurants found</h3>
          <p className="text-gray-500 dark:text-gray-400 mt-2">
            Try adjusting your filters or search query
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
    >
      {restaurants.map((restaurant) => (
        <motion.div key={restaurant.id} variants={cardVariants} className="relative">
          <RestaurantCard restaurant={restaurant} />
        </motion.div>
      ))}
    </motion.div>
  );
}

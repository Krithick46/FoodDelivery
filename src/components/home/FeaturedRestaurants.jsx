import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import RestaurantCard from '../restaurant/RestaurantCard';
import { RestaurantCardSkeleton } from '../ui/Skeleton';
import { ArrowRight } from 'lucide-react';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function FeaturedRestaurants({ restaurants, isLoading }) {
  return (
    <section className="py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Featured Restaurants
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Handpicked picks just for you
            </p>
          </div>
          <Link
            to="/restaurants"
            className="flex items-center gap-1 text-primary font-semibold text-sm hover:gap-2 transition-all"
          >
            See all <ArrowRight size={16} />
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <RestaurantCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {restaurants.map((restaurant) => (
              <motion.div key={restaurant.id} variants={cardVariants}>
                <RestaurantCard restaurant={restaurant} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}

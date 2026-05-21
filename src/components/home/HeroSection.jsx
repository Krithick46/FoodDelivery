import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Star, Clock, MapPin } from 'lucide-react';

export default function HeroSection() {
  const navigate = useNavigate();

  const stats = [
    { icon: Star, label: '50K+ Reviews', color: 'text-yellow-500' },
    { icon: Clock, label: '30 min avg delivery', color: 'text-blue-500' },
    { icon: MapPin, label: '200+ Restaurants', color: 'text-green-500' },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-white to-amber-50 dark:from-gray-900 dark:via-dark-bg dark:to-gray-900 py-16 lg:py-24">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-orange-300/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 dark:bg-orange-900/30 text-primary rounded-full text-sm font-semibold"
              >
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                Now delivering near you
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 dark:text-white leading-tight"
              >
                Delicious food,{' '}
                <span className="text-gradient">delivered fast</span>{' '}
                to your door
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-lg text-gray-500 dark:text-gray-400 max-w-md leading-relaxed"
              >
                Order from hundreds of top-rated restaurants. Get fresh meals
                delivered in 30 minutes or your money back.
              </motion.p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate('/restaurants')}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-white font-bold rounded-2xl text-lg shadow-lg shadow-orange-200 dark:shadow-orange-900/30 hover:bg-primary-600 transition-colors"
              >
                Order Now
                <ArrowRight size={20} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate('/restaurants')}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white dark:bg-dark-card text-gray-800 dark:text-gray-200 font-bold rounded-2xl text-lg border-2 border-gray-200 dark:border-dark-border hover:border-primary dark:hover:border-primary transition-colors"
              >
                Browse Menu
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-6"
            >
              {stats.map(({ icon: Icon, label, color }, i) => (
                <div key={i} className="flex items-center gap-2">
                  <Icon size={18} className={color} />
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-300">{label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right - Food Image Grid */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="relative hidden lg:block"
          >
            <div className="grid grid-cols-2 gap-4">
              {[
                { seed: 'hero-food1', delay: 0.1, scale: 'row-span-2' },
                { seed: 'hero-food2', delay: 0.2 },
                { seed: 'hero-food3', delay: 0.3 },
              ].map(({ seed, delay }, i) => (
                <motion.div
                  key={seed}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: delay + 0.4 }}
                  className={`rounded-2xl overflow-hidden shadow-lg ${i === 0 ? 'row-span-2' : ''}`}
                >
                  <img
                    src={`https://picsum.photos/seed/${seed}/400/300`}
                    alt="Food"
                    className="w-full h-full object-cover"
                    style={{ height: i === 0 ? '320px' : '150px' }}
                  />
                </motion.div>
              ))}
            </div>

            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, y: 20, x: -20 }}
              animate={{ opacity: 1, y: 0, x: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute -bottom-4 -left-4 bg-white dark:bg-dark-card rounded-2xl shadow-xl p-4 flex items-center gap-3"
            >
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center text-2xl">
                🛵
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Estimated delivery</p>
                <p className="font-bold text-gray-900 dark:text-white">25-35 mins</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

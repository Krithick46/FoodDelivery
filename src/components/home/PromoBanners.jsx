import { motion } from 'framer-motion';
import { promobanners } from '../../data/mockData';

export default function PromoBanners() {
  return (
    <section className="py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {promobanners.map((banner, i) => (
            <motion.div
              key={banner.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.02, y: -2 }}
              className={`relative overflow-hidden rounded-2xl p-6 cursor-pointer bg-gradient-to-br ${banner.bg} text-white`}
            >
              <div className="relative z-10">
                <p className="text-4xl mb-3">{banner.emoji}</p>
                <h3 className="text-xl font-bold leading-tight">{banner.title}</h3>
                <p className="mt-1 text-sm opacity-90">{banner.subtitle}</p>
                <button className="mt-4 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-semibold transition-colors backdrop-blur-sm">
                  Grab Deal
                </button>
              </div>
              {/* Decorative circle */}
              <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full" />
              <div className="absolute -right-4 -bottom-8 w-24 h-24 bg-white/10 rounded-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

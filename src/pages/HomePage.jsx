import { useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, ArrowDown, Star, Zap, Shield } from 'lucide-react';

function SpinningBadge() {
  const text = 'FOOD DELIVERY SERVICE • FOOD DELIVERY SERVICE • ';
  return (
    <div className="relative w-36 h-36">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0"
      >
        <svg viewBox="0 0 140 140" className="w-full h-full">
          <defs>
            <path
              id="badge-circle"
              d="M 70,70 m -52,0 a 52,52 0 1,1 104,0 a 52,52 0 1,1 -104,0"
            />
          </defs>
          <text fill="#111" fontSize="8.5" fontWeight="700" letterSpacing="2">
            <textPath href="#badge-circle">{text}</textPath>
          </text>
        </svg>
      </motion.div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-20 h-20 rounded-full bg-yellow flex items-center justify-center">
          <span className="text-3xl">🍕</span>
        </div>
      </div>
    </div>
  );
}

function CurvedBanner() {
  return (
    <div className="relative my-4">
      <svg viewBox="0 0 320 72" className="w-full max-w-xs">
        <path d="M 8,55 Q 160,5 312,55 L 312,72 Q 160,22 8,72 Z" fill="#111" />
        <text fill="white" fontSize="11.5" fontWeight="700">
          <textPath href="#banner-curve" startOffset="50%" textAnchor="middle">
            Food Ordering Website in your city
          </textPath>
        </text>
        <defs>
          <path id="banner-curve" d="M 20,52 Q 160,8 300,52" />
        </defs>
      </svg>
    </div>
  );
}

const stats = [
  { value: '2500+', label: 'Successful Delivery' },
  { value: '1800+', label: 'Happy Customer' },
  { value: '1200+', label: "Client's Review" },
];

const howItWorks = [
  { icon: '📍', step: '01', title: 'Pick a restaurant', desc: 'Browse hundreds of options near you filtered by cuisine and rating.' },
  { icon: '🍽️', step: '02', title: 'Choose your meal', desc: 'Explore full menus, add to cart, and customize your order.' },
  { icon: '🛵', step: '03', title: 'Fast delivery', desc: 'Your food is prepared fresh and at your door in under 40 mins.' },
];

export default function HomePage() {
  const navigate = useNavigate();
  const howRef = useRef(null);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* ── HERO: 3-zone grid ── */}
      <section className="grid grid-cols-1 lg:grid-cols-[1fr_400px_1fr] min-h-[calc(100vh-64px)] overflow-hidden">

        {/* LEFT — white */}
        <div className="hidden lg:flex flex-col justify-between px-12 py-14 bg-white dark:bg-dark-bg">
          {/* Top: spinning badge */}
          <div>
            <SpinningBadge />
          </div>

          {/* Middle: scroll cue */}
          <div className="flex flex-col items-start gap-2">
            <span className="text-xs font-semibold tracking-widest text-muted uppercase">Scroll Down</span>
            <div className="flex flex-col items-center gap-0.5 ml-1.5">
              <span className="block w-px h-8 bg-ink dark:bg-white/40 opacity-30" />
              <span className="block w-px h-2 bg-ink dark:bg-white/40 opacity-30" />
              <ArrowDown size={16} className="text-ink dark:text-white opacity-50" />
            </div>
          </div>

          {/* Bottom: description + CTA + reviews */}
          <div className="space-y-5">
            <p className="text-base text-ink dark:text-white leading-relaxed max-w-[220px]">
              One of the best food delivery website in the city.{' '}
              <span className="font-bold">Quick Service is our priority.</span>
            </p>
            <Link
              to="/restaurants"
              className="inline-flex text-sm font-bold underline underline-offset-4 text-ink dark:text-white hover:opacity-60 transition-opacity"
            >
              Find Restaurant
            </Link>
            <div className="flex items-center gap-3 pt-2">
              <div className="flex -space-x-2.5">
                {[11, 22, 33].map((seed) => (
                  <img
                    key={seed}
                    src={`https://picsum.photos/seed/av${seed}/40/40`}
                    alt="customer"
                    className="w-9 h-9 rounded-full border-2 border-white dark:border-dark-bg object-cover"
                  />
                ))}
              </div>
              <div>
                <p className="text-sm font-bold text-ink dark:text-white leading-none">12k+</p>
                <p className="text-xs text-muted mt-0.5">Customer Review</p>
              </div>
            </div>
          </div>
        </div>

        {/* CENTER — yellow column */}
        <div className="bg-yellow flex flex-col items-center pt-10 pb-0 px-8 relative overflow-hidden">
          {/* Headline */}
          <div className="text-center">
            <h1 className="text-[3.2rem] sm:text-[3.8rem] font-extrabold leading-[1.08] tracking-tight text-ink">
              Fastest<br />Delivery<br />Easy Pickup
            </h1>
            <p className="mt-3 text-sm font-medium text-ink/70 leading-snug">
              When You Are Too Lazy To Cook,<br />We Are Here For You
            </p>
            <button
              onClick={() => navigate('/restaurants')}
              className="mt-6 inline-flex items-center gap-2.5 bg-ink text-white px-7 py-3 rounded-full text-sm font-bold hover:opacity-80 active:scale-95 transition-all"
            >
              <Search size={15} />
              <span className="opacity-40">|</span>
              Find Restaurant
            </button>
          </div>

          {/* Delivery person hero image */}
          <div className="mt-6 flex-1 flex items-end justify-center w-full">
            <img
              src="https://picsum.photos/seed/scooter99/380/480"
              alt="Delivery"
              className="w-64 sm:w-72 object-cover object-top"
              style={{ borderRadius: '180px 180px 0 0' }}
            />
          </div>
        </div>

        {/* RIGHT — white */}
        <div className="hidden lg:flex flex-col justify-between px-12 py-14 bg-white dark:bg-dark-bg">
          {/* Top: action hero */}
          <div className="flex justify-end">
            <motion.img
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              src="https://picsum.photos/seed/runner77/300/280"
              alt="Fast delivery"
              className="w-40 rounded-2xl object-cover"
            />
          </div>

          {/* Middle: curved banner */}
          <CurvedBanner />

          {/* Bottom: stats */}
          <div className="space-y-7">
            {stats.map((s) => (
              <motion.div
                key={s.value}
                initial={{ x: 30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <p className="text-4xl font-extrabold text-ink dark:text-white leading-none">{s.value}</p>
                <p className="text-sm text-muted mt-1">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile-only bottom content */}
        <div className="lg:hidden bg-white dark:bg-dark-bg px-6 py-10 grid grid-cols-2 gap-6">
          {stats.map((s) => (
            <div key={s.value}>
              <p className="text-3xl font-extrabold text-ink dark:text-white">{s.value}</p>
              <p className="text-xs text-muted mt-1">{s.label}</p>
            </div>
          ))}
          <div className="col-span-2 flex items-center justify-between pt-4 border-t border-gray-100 dark:border-dark-border">
            <div className="flex -space-x-2">
              {[11, 22, 33].map((seed) => (
                <img key={seed} src={`https://picsum.photos/seed/av${seed}/40/40`} alt="" className="w-8 h-8 rounded-full border-2 border-white dark:border-dark-bg object-cover" />
              ))}
            </div>
            <span className="text-sm font-bold text-ink dark:text-white">12k+ Reviews</span>
          </div>
        </div>
      </section>

      {/* ── TRUST STRIP ── */}
      <section className="py-12 dark:border-dark-border">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            {[
              { icon: Zap, title: '30-min delivery', sub: 'Average doorstep time' },
              { icon: Star, title: '4.8★ rated', sub: 'Top restaurants only' },
              { icon: Shield, title: 'Safe checkout', sub: '100% secure payments' },
            ].map(({ icon: Icon, title, sub }, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center gap-2"
              >
                <div className="w-10 h-10 bg-yellow rounded-full flex items-center justify-center">
                  <Icon size={18} className="text-ink" />
                </div>
                <p className="font-bold text-ink dark:text-white text-sm">{title}</p>
                <p className="text-xs text-muted">{sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BAND ── */}
      <section className="bg-yellow py-16">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-ink leading-tight mb-6">
            Hungry? Let's find your next meal.
          </h2>
          <Link
            to="/restaurants"
            className="inline-flex items-center gap-2 bg-ink text-white px-8 py-4 rounded-full text-base font-bold hover:opacity-80 transition-opacity"
          >
            <Search size={18} />
            Browse Restaurants
          </Link>
        </div>
      </section>
    </motion.div>
  );
}

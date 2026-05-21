import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Sun, Moon, Menu, X } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const { cartCount, setIsCartOpen } = useCart();
  const { user, logout, isAuthenticated } = useAuth();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { to: '/', label: 'Home' },
    { to: '/restaurants', label: 'Restaurant' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-dark-bg border-b border-gray-100 dark:border-dark-border">
      <div className="flex items-stretch h-16">

        {/* Logo section */}
        <div className="flex items-center px-6 md:px-10 border-r border-gray-100 dark:border-dark-border">
          <Link to="/" className="text-xl font-extrabold tracking-tight text-ink dark:text-white">
            QU<span className="bg-yellow text-ink px-0.5">I</span>K
          </Link>
        </div>

        {/* Nav links — center */}
        <nav className="hidden md:flex items-center gap-8 px-10 border-r border-gray-100 dark:border-dark-border">
          {links.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`text-sm font-semibold transition-colors ${
                isActive(to)
                  ? 'text-ink dark:text-white'
                  : 'text-muted hover:text-ink dark:hover:text-white'
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-3 ml-auto px-6">
          {/* Theme */}
          <button
            onClick={toggleTheme}
            className="p-2 text-muted hover:text-ink dark:hover:text-white transition-colors"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Cart */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 text-muted hover:text-ink dark:hover:text-white transition-colors"
            aria-label="Cart"
          >
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-yellow text-ink text-[10px] font-bold rounded-full flex items-center justify-center"
              >
                {cartCount}
              </motion.span>
            )}
          </button>

          {/* Auth CTA */}
          {isAuthenticated ? (
            <div className="hidden md:flex items-center gap-3">
              <Link
                to="/profile"
                className="flex items-center gap-2 text-sm font-semibold text-ink dark:text-white"
              >
                <div className="w-7 h-7 rounded-full bg-yellow flex items-center justify-center text-ink text-xs font-bold">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                {user.name.split(' ')[0]}
              </Link>
              <button
                onClick={logout}
                className="text-sm font-semibold text-muted hover:text-ink dark:hover:text-white transition-colors"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="hidden md:inline-flex items-center px-5 py-2 bg-ink dark:bg-white text-white dark:text-ink text-sm font-bold rounded-full hover:opacity-80 transition-opacity"
            >
              Connect
            </Link>
          )}

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen((p) => !p)}
            className="md:hidden p-2 text-muted hover:text-ink dark:hover:text-white"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-gray-100 dark:border-dark-border bg-white dark:bg-dark-bg overflow-hidden"
          >
            <div className="px-6 py-5 space-y-4">
              {links.map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setMobileOpen(false)}
                  className="block text-base font-semibold text-ink dark:text-white"
                >
                  {label}
                </Link>
              ))}
              {isAuthenticated ? (
                <>
                  <Link
                    to="/profile"
                    onClick={() => setMobileOpen(false)}
                    className="block text-base font-semibold text-ink dark:text-white"
                  >
                    Profile
                  </Link>
                  <button
                    onClick={() => { setMobileOpen(false); logout(); }}
                    className="block text-base font-semibold text-muted"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex px-6 py-2.5 bg-ink text-white text-sm font-bold rounded-full"
                >
                  Connect
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

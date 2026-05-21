import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 dark:border-dark-border bg-white dark:bg-dark-bg">
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link to="/" className="text-lg font-extrabold text-ink dark:text-white">
          QU<span className="bg-yellow text-ink px-0.5">I</span>K
        </Link>
        <div className="flex gap-6 text-sm font-semibold text-muted">
          <Link to="/" className="hover:text-ink dark:hover:text-white transition-colors">Home</Link>
          <Link to="/restaurants" className="hover:text-ink dark:hover:text-white transition-colors">Restaurants</Link>
          <Link to="/login" className="hover:text-ink dark:hover:text-white transition-colors">Login</Link>
        </div>
        <p className="text-xs text-muted">© {new Date().getFullYear()} QUIK. All rights reserved.</p>
      </div>
    </footer>
  );
}

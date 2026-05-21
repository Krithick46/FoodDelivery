import { useState } from 'react';
import { motion } from 'framer-motion';
import { LogOut, Heart, ShoppingBag, ChevronRight, Edit2, Check, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { restaurants as allRestaurants } from '../data/mockData';
import toast from 'react-hot-toast';

const mockOrders = [
  { id: 'ORD-001', restaurant: 'Pizza Paradise', items: 3, total: 749, date: '18 May 2025', status: 'Delivered' },
  { id: 'ORD-002', restaurant: 'Burger Barn', items: 2, total: 489, date: '14 May 2025', status: 'Delivered' },
  { id: 'ORD-003', restaurant: 'Sushi Central', items: 4, total: 1240, date: '9 May 2025', status: 'Delivered' },
];

export default function ProfilePage() {
  const { user, logout, updateUser } = useAuth();
  const { wishlist } = useWishlist();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [nameInput, setNameInput] = useState(user?.name || '');

  const savedRestaurants = allRestaurants.filter((r) => wishlist.includes(r.id));

  const handleLogout = () => {
    logout();
    toast.success('Logged out');
    navigate('/');
  };

  const saveName = () => {
    if (nameInput.trim() && updateUser) updateUser({ name: nameInput.trim() });
    setEditing(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="min-h-screen bg-white dark:bg-dark-bg"
    >
      {/* Header strip */}
      <div className="border-b border-gray-100 dark:border-dark-border px-6 md:px-12 py-10">
        <p className="text-xs font-bold tracking-widest text-muted uppercase mb-1">Account</p>
        <div className="flex items-end justify-between">
          <h1 className="text-4xl md:text-5xl font-extrabold text-ink dark:text-white">Profile</h1>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm font-semibold text-muted hover:text-ink dark:hover:text-white transition-colors pb-1"
          >
            <LogOut size={15} />
            Logout
          </button>
        </div>
      </div>

      <div className="px-6 md:px-12 py-10 max-w-3xl mx-auto space-y-12">

        {/* Identity card */}
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 rounded-full bg-yellow flex items-center justify-center text-3xl font-extrabold text-ink flex-shrink-0">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1">
            {editing ? (
              <div className="flex items-center gap-2">
                <input
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') saveName(); if (e.key === 'Escape') setEditing(false); }}
                  autoFocus
                  className="text-2xl font-extrabold bg-transparent border-b-2 border-yellow text-ink dark:text-white focus:outline-none w-48"
                />
                <button onClick={saveName} className="text-yellow"><Check size={18} /></button>
                <button onClick={() => setEditing(false)} className="text-muted"><X size={16} /></button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-extrabold text-ink dark:text-white">{user?.name}</h2>
                <button onClick={() => setEditing(true)} className="text-muted hover:text-ink dark:hover:text-white">
                  <Edit2 size={15} />
                </button>
              </div>
            )}
            <p className="text-sm text-muted mt-0.5">{user?.email}</p>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-px bg-gray-100 dark:bg-dark-border rounded-2xl overflow-hidden">
          {[
            { icon: '📦', label: 'Orders', value: mockOrders.length },
            { icon: '❤️', label: 'Saved', value: savedRestaurants.length },
            { icon: '⭐', label: 'Avg Rating', value: '4.8' },
          ].map(({ icon, label, value }) => (
            <div key={label} className="bg-white dark:bg-dark-card px-6 py-5 text-center">
              <p className="text-2xl mb-1">{icon}</p>
              <p className="text-2xl font-extrabold text-ink dark:text-white">{value}</p>
              <p className="text-xs text-muted mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        {/* Order history */}
        <div>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-extrabold text-ink dark:text-white">Recent Orders</h2>
            <span className="text-xs text-muted font-semibold">{mockOrders.length} orders</span>
          </div>
          <div className="space-y-3">
            {mockOrders.map((order, i) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}
                className="flex items-center justify-between p-4 border border-gray-100 dark:border-dark-border rounded-xl hover:border-yellow dark:hover:border-yellow transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-yellow/20 flex items-center justify-center">
                    <ShoppingBag size={16} className="text-ink dark:text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-ink dark:text-white">{order.restaurant}</p>
                    <p className="text-xs text-muted">{order.items} items · {order.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-ink dark:text-white">₹{order.total}</p>
                  <span className="text-[10px] font-bold bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400 px-2 py-0.5 rounded-full">
                    {order.status}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Saved restaurants */}
        {savedRestaurants.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-extrabold text-ink dark:text-white">Saved</h2>
              <Link to="/restaurants" className="text-xs font-bold text-muted hover:text-ink dark:hover:text-white underline underline-offset-2">
                Browse all
              </Link>
            </div>
            <div className="space-y-3">
              {savedRestaurants.map((r, i) => (
                <motion.div
                  key={r.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Link
                    to={`/restaurant/${r.id}`}
                    className="flex items-center gap-4 p-4 border border-gray-100 dark:border-dark-border rounded-xl hover:border-yellow dark:hover:border-yellow transition-colors group"
                  >
                    <img
                      src={r.image}
                      alt={r.name}
                      className="w-14 h-14 rounded-xl object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-ink dark:text-white">{r.name}</p>
                      <p className="text-xs text-muted truncate">{r.cuisine.join(' · ')}</p>
                    </div>
                    <ChevronRight size={16} className="text-muted group-hover:text-ink dark:group-hover:text-white transition-colors flex-shrink-0" />
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

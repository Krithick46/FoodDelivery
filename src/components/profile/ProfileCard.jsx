import { useState } from 'react';
import { motion } from 'framer-motion';
import { Edit2, Check, X, Mail, Calendar } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function ProfileCard() {
  const { user, updateProfile } = useAuth();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [nameError, setNameError] = useState('');

  const initials = user?.name
    ? user.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : '?';

  const handleSave = () => {
    if (!name.trim()) {
      setNameError('Name cannot be empty');
      return;
    }
    if (name.trim().length < 2) {
      setNameError('Name must be at least 2 characters');
      return;
    }
    updateProfile({ name: name.trim() });
    setEditing(false);
    setNameError('');
  };

  const handleCancel = () => {
    setName(user?.name || '');
    setEditing(false);
    setNameError('');
  };

  const joinDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-IN', {
        month: 'long',
        year: 'numeric',
      })
    : 'Recently';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card p-6"
    >
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
        {/* Avatar */}
        <div className="relative">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-orange-400 flex items-center justify-center text-white text-2xl font-black shadow-lg">
            {initials}
          </div>
          <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white dark:border-dark-card" />
        </div>

        {/* Info */}
        <div className="flex-1 text-center sm:text-left">
          {editing ? (
            <div className="space-y-2">
              <div>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setNameError('');
                  }}
                  className={`input-field text-base font-semibold max-w-xs ${
                    nameError ? 'border-red-400 focus:ring-red-400' : ''
                  }`}
                  autoFocus
                />
                {nameError && (
                  <p className="text-xs text-red-500 mt-1">{nameError}</p>
                )}
              </div>
              <div className="flex gap-2">
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSave}
                  className="flex items-center gap-1.5 px-4 py-2 bg-primary text-white font-semibold text-sm rounded-xl hover:bg-primary-600 transition-colors"
                >
                  <Check size={14} />
                  Save
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCancel}
                  className="flex items-center gap-1.5 px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-semibold text-sm rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                >
                  <X size={14} />
                  Cancel
                </motion.button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <h2 className="text-2xl font-black text-gray-900 dark:text-white">
                  {user?.name}
                </h2>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => {
                    setName(user?.name || '');
                    setEditing(true);
                  }}
                  className="p-1.5 text-gray-400 hover:text-primary rounded-lg hover:bg-orange-50 dark:hover:bg-orange-900/20 transition-colors"
                  aria-label="Edit name"
                >
                  <Edit2 size={16} />
                </motion.button>
              </div>
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-2 mt-2 text-sm text-gray-500 dark:text-gray-400">
                <span className="flex items-center gap-1.5">
                  <Mail size={14} />
                  {user?.email}
                </span>
                <span className="hidden sm:block">•</span>
                <span className="flex items-center gap-1.5">
                  <Calendar size={14} />
                  Member since {joinDate}
                </span>
              </div>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
}

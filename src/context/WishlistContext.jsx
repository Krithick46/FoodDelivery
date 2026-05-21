import { createContext, useContext, useEffect, useState } from 'react';
import toast from 'react-hot-toast';

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('foodapp_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('foodapp_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWishlist = (restaurantId, restaurantName) => {
    setWishlist((prev) => {
      if (prev.includes(restaurantId)) {
        toast.success(`Removed from favourites`, { icon: '💔', duration: 1500 });
        return prev.filter((id) => id !== restaurantId);
      } else {
        toast.success(`${restaurantName || 'Restaurant'} added to favourites`, {
          icon: '❤️',
          duration: 1500,
        });
        return [...prev, restaurantId];
      }
    });
  };

  const isWishlisted = (restaurantId) => wishlist.includes(restaurantId);

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, isWishlisted }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
}

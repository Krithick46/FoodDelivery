import { createContext, useContext, useEffect, useState } from 'react';
import toast from 'react-hot-toast';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('foodapp_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [cartRestaurantId, setCartRestaurantId] = useState(() => {
    return localStorage.getItem('foodapp_cart_restaurant') || null;
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('foodapp_cart', JSON.stringify(cartItems));
    if (cartRestaurantId) {
      localStorage.setItem('foodapp_cart_restaurant', cartRestaurantId);
    } else {
      localStorage.removeItem('foodapp_cart_restaurant');
    }
  }, [cartItems, cartRestaurantId]);

  const addToCart = (item, restaurantId) => {
    if (cartItems.length > 0 && cartRestaurantId && cartRestaurantId !== restaurantId) {
      toast.error('Clear your cart before ordering from another restaurant', {
        icon: '⚠️',
      });
      return false;
    }

    setCartRestaurantId(restaurantId);
    setCartItems((prev) => {
      const existing = prev.find((ci) => ci.id === item.id);
      if (existing) {
        return prev.map((ci) =>
          ci.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci
        );
      }
      return [...prev, { ...item, quantity: 1, restaurantId }];
    });

    toast.success(`${item.name} added to cart`, {
      icon: '🛒',
      duration: 1500,
    });
    return true;
  };

  const removeFromCart = (itemId) => {
    setCartItems((prev) => {
      const updated = prev.filter((ci) => ci.id !== itemId);
      if (updated.length === 0) setCartRestaurantId(null);
      return updated;
    });
  };

  const updateQuantity = (itemId, qty) => {
    if (qty <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCartItems((prev) =>
      prev.map((ci) => (ci.id === itemId ? { ...ci, quantity: qty } : ci))
    );
  };

  const clearCart = () => {
    setCartItems([]);
    setCartRestaurantId(null);
  };

  const getItemQuantity = (itemId) => {
    const item = cartItems.find((ci) => ci.id === itemId);
    return item ? item.quantity : 0;
  };

  const cartCount = cartItems.reduce((sum, ci) => sum + ci.quantity, 0);
  const cartSubtotal = cartItems.reduce((sum, ci) => sum + ci.price * ci.quantity, 0);
  const deliveryFee = cartSubtotal > 0 ? (cartSubtotal >= 299 ? 0 : 49) : 0;
  const taxes = Math.round(cartSubtotal * 0.05);
  const cartTotal = cartSubtotal + deliveryFee + taxes;

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartRestaurantId,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getItemQuantity,
        cartCount,
        cartSubtotal,
        deliveryFee,
        taxes,
        cartTotal,
        isCartOpen,
        setIsCartOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
